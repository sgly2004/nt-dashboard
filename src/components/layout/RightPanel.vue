<script setup>
import { computed } from 'vue';
import ChartBox from '../charts/ChartBox.vue';
import { PLATFORMS, TITLES, PRODUCTION_STAGES, DISTRIBUTION_STAGES, COMPUTE_LOAD } from '../../mock/manju.js';

const platformOption = computed(() => ({
  tooltip: {
    trigger: 'item',
    backgroundColor: 'rgba(8, 14, 30, 0.94)',
    borderColor: 'rgba(0, 240, 255, 0.4)',
    textStyle: { color: '#e6f2ff', fontSize: 11 },
    formatter: (p) => p.name + '<br/>剧集 ' + p.value + ' 部 · 占比 ' + p.percent + '%'
  },
  legend: {
    orient: 'vertical',
    right: 4,
    top: 'center',
    itemWidth: 8,
    itemHeight: 8,
    itemGap: 7,
    textStyle: { color: '#9fb3d4', fontSize: 10 },
    formatter: (name) => {
      const item = PLATFORMS.find((p) => p.name === name);
      return name + '  ' + item.share + '%';
    }
  },
  series: [{
    type: 'pie',
    radius: ['46%', '68%'],
    center: ['32%', '50%'],
    avoidLabelOverlap: true,
    itemStyle: {
      borderColor: '#0a1022',
      borderWidth: 2
    },
    label: { show: false },
    emphasis: {
      scaleSize: 6,
      label: { show: true, fontSize: 12, fontWeight: 700, color: '#fff', formatter: '{b}<br/>{c}' }
    },
    data: PLATFORMS.map((p) => ({ name: p.name, value: p.eps, itemStyle: { color: p.color } }))
  }]
}));

const stageMeta = computed(() => {
  const map = {};
  PRODUCTION_STAGES.forEach((s) => (map[s.key] = s));
  DISTRIBUTION_STAGES.forEach((s) => (map[s.key] = s));
  return map;
});

// eta 形如 MM-DD，跨年时 1 月排在 12 月之后
const etaKey = (eta) => {
  const m = /^(\d{2})-(\d{2})$/.exec(eta);
  if (!m) return Number.MAX_SAFE_INTEGER;
  const month = Number(m[1]);
  return (month <= 9 ? month + 12 : month) * 100 + Number(m[2]);
};

const inProduction = computed(() =>
  TITLES.filter((t) => t.progress < 100)
    .sort((a, b) => etaKey(a.eta) - etaKey(b.eta))
    .slice(0, 7)
);

// 算力行：主力 + 零星，按 QPS 降序
const computeRows = computed(() => {
  const main = [...COMPUTE_LOAD.main].sort((a, b) => b.qps - a.qps);
  const minor = [...COMPUTE_LOAD.minor].sort((a, b) => b.qps - a.qps);
  const maxQps = main[0].qps;
  return { main, minor, maxQps };
});
</script>

<template>
  <div class="right-panel">
    <div class="panel platform-panel">
      <div class="panel-title">
        <span class="bar"></span>
        <span>平台分发占比</span>
        <span class="sub">666 部在架</span>
      </div>
      <div class="panel-body">
        <ChartBox :option="platformOption" />
      </div>
    </div>

    <div class="panel progress-panel">
      <div class="panel-title">
        <span class="bar"></span>
        <span>在制剧目进度</span>
        <span class="sub">按上线临近排序</span>
      </div>
      <div class="panel-body list">
        <div v-for="t in inProduction" :key="t.name" class="title-row">
          <div class="t-head">
            <span class="t-name">{{ t.name }}</span>
            <span class="t-city">{{ t.city }}</span>
            <span class="t-eta">预计 {{ t.eta }}</span>
          </div>
          <div class="t-body">
            <div class="t-stages">
              <span
                v-for="(s, i) in (t.progress >= 91 ? DISTRIBUTION_STAGES : PRODUCTION_STAGES)"
                :key="s.key"
                class="stage"
                :class="{ done: t.progress >= ((i + 1) * 100) / (t.progress >= 91 ? 4 : 6) }"
                :style="t.progress >= ((i + 1) * 100) / (t.progress >= 91 ? 4 : 6) ? { background: s.color, boxShadow: '0 0 7px ' + s.color } : {}"
              >
                {{ s.label }}
              </span>
            </div>
            <span class="t-pct num">{{ t.progress }}%</span>
          </div>
        </div>
      </div>
    </div>

    <div class="panel compute-panel">
      <div class="panel-title">
        <span class="bar"></span>
        <span>算力消耗</span>
        <span class="sub">并发 / QPS / QPM</span>
      </div>
      <div class="panel-body compute-body">
        <div class="compute-head">
          <span class="ch-name">模型 / 通道</span>
          <span class="ch-sup">供应商</span>
          <span class="ch-num">并发</span>
          <span class="ch-num">QPS</span>
          <span class="ch-num">QPM</span>
        </div>

        <div class="compute-list">
          <div v-for="r in computeRows.main" :key="r.key" class="compute-row">
            <span class="c-name">
              {{ r.name }}
              <i class="c-kind" :class="r.kind">{{ r.kind === 'model' ? '模型' : '通道' }}</i>
            </span>
            <span class="c-sup">{{ r.supplier }}</span>
            <span class="c-num num">{{ r.concurrency }}</span>
            <span class="c-num num strong">{{ r.qps.toFixed(1) }}</span>
            <span class="c-num num">{{ r.qpm }}</span>
            <span class="c-bar"><i :style="{ width: (r.qps / computeRows.maxQps * 100) + '%' }"></i></span>
          </div>

          <div class="compute-divider">零星调用</div>

          <div v-for="r in computeRows.minor" :key="r.key" class="compute-row minor">
            <span class="c-name">
              {{ r.name }}
              <i class="c-kind" :class="r.kind">{{ r.kind === 'model' ? '模型' : '通道' }}</i>
            </span>
            <span class="c-sup">{{ r.supplier }}</span>
            <span class="c-num num">{{ r.concurrency }}</span>
            <span class="c-num num strong">{{ r.qps.toFixed(1) }}</span>
            <span class="c-num num">{{ r.qpm }}</span>
            <span class="c-bar"><i :style="{ width: (r.qps / computeRows.maxQps * 100) + '%' }"></i></span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.right-panel {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-height: 0;
}
.platform-panel { flex: 0.85; }
.progress-panel { flex: 1.2; }
.list {
  display: flex;
  flex-direction: column;
  gap: 6px;
  overflow-y: auto;
}

.title-row {
  padding: 5px 7px;
  background: rgba(255, 255, 255, 0.022);
  border-left: 2px solid rgba(0, 240, 255, 0.35);
  transition: background var(--dur-fast), border-color var(--dur-fast);
  &:hover {
    background: rgba(0, 240, 255, 0.06);
    border-left-color: var(--neon-cyan);
  }
}
.t-head {
  display: flex; align-items: baseline; gap: 6px;
  margin-bottom: 4px;
}
.t-name {
  font-size: 11.5px; font-weight: 700; color: var(--text-hi);
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  max-width: 130px;
}
.t-city { font-size: 9.5px; color: #7fe9ff; }
.t-eta { margin-left: auto; font-size: 9px; color: var(--text-low); font-family: var(--font-mono); }
.t-body { display: flex; align-items: center; gap: 7px; }
.t-stages { flex: 1; display: flex; gap: 3px; }
.stage {
  flex: 1;
  font-size: 8.5px;
  text-align: center;
  padding: 2px 0;
  color: var(--text-low);
  background: rgba(255, 255, 255, 0.05);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: background var(--dur-mid), color var(--dur-mid);
  &.done { color: #04070f; font-weight: 700; }
}
.t-pct {
  font-size: 11px; font-weight: 700; color: var(--text-hi);
  min-width: 32px; text-align: right;
}

/* ---- 算力消耗表 ---- */
.compute-panel { flex: 1.05; }

.compute-body {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 8px 10px;
}

.compute-head {
  display: grid;
  grid-template-columns: 1fr 62px 42px 44px 46px;
  gap: 6px;
  padding-bottom: 4px;
  border-bottom: 1px solid rgba(0, 240, 255, 0.16);
  font-size: 9.5px;
  color: var(--text-low);
  letter-spacing: 0.06em;
}
.ch-sup { text-align: center; }
.ch-num { text-align: right; }

.compute-list {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.compute-row {
  position: relative;
  display: grid;
  grid-template-columns: 1fr 62px 42px 44px 46px;
  gap: 6px;
  align-items: center;
  padding: 4px 5px;
  background: rgba(255, 255, 255, 0.022);
  border-left: 2px solid rgba(0, 240, 255, 0.35);
  transition: background var(--dur-fast), border-color var(--dur-fast);
  &:hover {
    background: rgba(0, 240, 255, 0.07);
    border-left-color: var(--neon-cyan);
  }
}
.compute-row.minor {
  border-left-color: rgba(255, 255, 255, 0.12);
  opacity: 0.62;
}

.c-name {
  font-size: 11px;
  font-weight: 700;
  color: var(--text-hi);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  padding-right: 34px;
}
.c-kind {
  font-style: normal;
  font-size: 8px;
  font-weight: 400;
  padding: 0 3px;
  margin-left: 4px;
  border-radius: 2px;
  vertical-align: 1px;
}
.c-kind.model {
  color: #7fe9ff;
  background: rgba(0, 240, 255, 0.12);
}
.c-kind.channel {
  color: #ff8dc4;
  background: rgba(255, 45, 149, 0.12);
}

.c-sup {
  font-size: 9.5px;
  color: var(--text-low);
  text-align: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.c-num {
  font-size: 11px;
  color: var(--text-mid);
  text-align: right;
}
.c-num.strong {
  color: var(--neon-cyan);
  font-weight: 700;
}

.c-bar {
  position: absolute;
  left: 0; right: 0; bottom: 0;
  height: 2px;
  background: rgba(255, 255, 255, 0.05);
  pointer-events: none;
  i {
    display: block;
    height: 100%;
    background: linear-gradient(90deg, rgba(0, 240, 255, 0.25), var(--neon-cyan));
    box-shadow: 0 0 6px rgba(0, 240, 255, 0.5);
    transition: width 0.7s var(--ease-out);
  }
}
.compute-row.minor .c-bar i {
  background: linear-gradient(90deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.35));
  box-shadow: none;
}

.compute-divider {
  margin: 3px 0 1px;
  font-size: 9px;
  letter-spacing: 0.16em;
  color: var(--text-low);
  display: flex;
  align-items: center;
  gap: 6px;
  &::after {
    content: '';
    flex: 1;
    height: 1px;
    background: rgba(255, 255, 255, 0.08);
  }
}
</style>
