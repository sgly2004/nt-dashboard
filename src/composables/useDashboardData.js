import { ref, computed } from 'vue';
import {
  hourlyInvocationsWan,
  cityList,
  modelRankingConfig,
  resourceConfig,
  notificationList
} from '../mock/index.js';

/** 秒级 tick + 墙钟，驱动所有依赖时间的 computed 每秒重算 */
const now = ref(new Date());
const secondTick = ref(0);

if (typeof window !== 'undefined') {
  setInterval(() => {
    now.value = new Date();
    secondTick.value++;
  }, 1000);
}

// --- 确定性 hash / PRNG：用于每小时 3600 个增量与 B 类固定 offset
function hashString(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function getDayKey(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

const incrementsCache = new Map();
const prefixCache = new Map();

/** 生成本小时 3600 个正增量（万），和为 wh；单秒在基准 ±15% 内，seed 为 day+hour */
function getSecondIncrementsWan(dayKey, hour) {
  const wh = hourlyInvocationsWan[hour] ?? 0;
  const cacheKey = `${dayKey}@${hour}`;
  if (incrementsCache.has(cacheKey)) {
    return incrementsCache.get(cacheKey);
  }
  if (wh <= 0) {
    const z = new Array(3600).fill(0);
    incrementsCache.set(cacheKey, z);
    return z;
  }
  const base = wh / 3600;
  const seed = hashString(`incr|${cacheKey}`);
  const rng = mulberry32(seed);
  const raw = new Array(3600);
  for (let i = 0; i < 3600; i++) {
    const r = 0.85 + 0.3 * rng();
    raw[i] = r;
  }
  const sumR = raw.reduce((a, b) => a + b, 0);
  const inc = raw.map((r) => (wh * r) / sumR);
  const s = inc.reduce((a, b) => a + b, 0);
  inc[3599] += wh - s;
  incrementsCache.set(cacheKey, inc);

  const prefix = new Array(3601);
  prefix[0] = 0;
  for (let i = 0; i < 3600; i++) {
    prefix[i + 1] = prefix[i] + inc[i];
  }
  prefixCache.set(cacheKey, prefix);
  return inc;
}

function getPrefixWan(dayKey, hour) {
  const key = `${dayKey}@${hour}`;
  if (prefixCache.has(key)) {
    return prefixCache.get(key);
  }
  getSecondIncrementsWan(dayKey, hour);
  return prefixCache.get(key);
}

/** [-1000, 1000] 确定性，同日同 key 固定 */
function offsetBounded(dayKey, kind, name) {
  const h = hashString(`off|${dayKey}|${kind}|${name}`);
  return (h % 2001) - 1000;
}

const secondsToNextDataRefresh = computed(() => {
  void secondTick.value;
  const s = new Date().getSeconds();
  return s === 0 ? 0 : 60 - s;
});

const nextDataRefreshLabel = computed(() => {
  const t = secondsToNextDataRefresh.value;
  const m = Math.floor(t / 60);
  const s = t % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
});

function readClock() {
  void secondTick.value;
  const d = new Date();
  return {
    d,
    dayKey: getDayKey(d),
    h: d.getHours(),
    m: d.getMinutes(),
    s: d.getSeconds()
  };
}

/** 今日累计万：已完成整小时 + 本小时按秒前缀和 */
const totalInvocationsWan = computed(() => {
  const { dayKey, h, m, s } = readClock();
  const elapsedSecond = m * 60 + s;
  const completedWan = hourlyInvocationsWan.slice(0, h).reduce((a, b) => a + b, 0);
  if (h >= 24) {
    return hourlyInvocationsWan.reduce((a, b) => a + b, 0);
  }
  getSecondIncrementsWan(dayKey, h);
  const prefix = getPrefixWan(dayKey, h);
  const partialWan = prefix[Math.min(elapsedSecond, 3600)];
  return completedWan + partialWan;
});

const totalInvocationsActual = computed(() => totalInvocationsWan.value * 10_000);

const totalTokensBillion = computed(() =>
  Math.floor((totalInvocationsWan.value * 10_000 * 25_500) / 1e8)
);

const activeCustomers = computed(() => {
  const { m, s, h } = readClock();
  const t = h + (m * 60 + s) / 3600;
  return Math.round(8500 + 87 * t);
});

const concurrentRequests = computed(() => Math.floor(activeCustomers.value * 1.4));

const topCitiesData = computed(() => {
  const { dayKey } = readClock();
  const actual = totalInvocationsActual.value;
  return cityList.map((c) => {
    const off = offsetBounded(dayKey, 'city', c.name);
    return {
      name: c.name,
      value: Math.round(actual * c.ratio) + off
    };
  });
});

const modelRankingData = computed(() => {
  const { dayKey } = readClock();
  const actual = totalInvocationsActual.value;
  const rows = modelRankingConfig.map((m) => {
    const off = offsetBounded(dayKey, 'model', m.name);
    return {
      name: m.name,
      provider: m.provider,
      invocations: Math.round(actual * m.ratio) + off
    };
  });
  const sum = rows.reduce((a, r) => a + r.invocations, 0) || 1;
  return rows.map((r) => ({ ...r, share: (r.invocations / sum) * 100 }));
});

const resourceSourcesData = computed(() => {
  const { dayKey } = readClock();
  const actual = totalInvocationsActual.value;
  const rows = resourceConfig.map((r) => {
    const off = offsetBounded(dayKey, 'res', r.provider);
    return {
      provider: r.provider,
      location: r.location,
      invocations: Math.round(actual * r.ratio) + off
    };
  });
  const sum = rows.reduce((a, r) => a + r.invocations, 0) || 1;
  return rows.map((r) => ({ ...r, ratio: (r.invocations / sum) * 100 }));
});

const trendSeries = computed(() => {
  const { dayKey, h, m, s } = readClock();
  getSecondIncrementsWan(dayKey, h);
  const prefix = getPrefixWan(dayKey, h);
  const elapsedSecond = m * 60 + s;
  const partialThisHour = prefix[Math.min(elapsedSecond, 3600)];

  const labels = [];
  const invocation = [];
  const token = [];
  for (let i = 0; i < h; i++) {
    const w = hourlyInvocationsWan[i];
    labels.push(`${i}:00`);
    invocation.push(w);
    token.push(Math.round(w * 2.55 * 10) / 10);
  }
  if (h < 24) {
    labels.push(`${h}:00`);
    invocation.push(partialThisHour);
    token.push(Math.round(partialThisHour * 2.55 * 10) / 10);
  }
  return { labels, invocation, token };
});

const currentHour = computed(() => {
  void secondTick.value;
  return now.value.getHours();
});

const currentMinute = computed(() => {
  void secondTick.value;
  return now.value.getMinutes();
});

const activeNotifications = computed(() => {
  const { h, m } = readClock();
  const mm = m;
  const pad = (n) => String(n).padStart(2, '0');
  if (mm === 0) {
    return [`[${pad(h)}:00] 系统运行正常，等待本小时数据更新`];
  }
  return notificationList
    .filter((n) => n.minute <= mm)
    .map((n) => `[${pad(h)}:${pad(n.minute)}] ${n.text}`);
});

export function useDashboardData() {
  return {
    now,
    secondTick,
    secondsToNextDataRefresh,
    nextDataRefreshLabel,
    currentHour,
    currentMinute,
    totalInvocationsWan,
    totalInvocationsActual,
    totalTokensBillion,
    activeCustomers,
    concurrentRequests,
    topCitiesData,
    modelRankingData,
    resourceSourcesData,
    trendSeries,
    activeNotifications
  };
}
