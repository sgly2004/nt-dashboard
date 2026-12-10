<script setup>
import { computed } from 'vue';
import ChartBox from '../charts/ChartBox.vue';
import { PLATFORMS, TITLES, PRODUCTION_STAGES, DISTRIBUTION_STAGES, BOTTLENECKS } from '../../mock/manju.js';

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

const inProduction = computed(() =>
  TITLES.filter((t) => t.progress < 100).slice(0, 7)
);

const bottlenecks = BOTTLENECKS;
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

    <div class="panel bottleneck-panel">
      <div class="panel-title">
        <span class="bar"></span>
        <span>产能瓶颈</span>
        <span class="sub">行业共性</span>
      </div>
      <div class="panel-body list">
        <div v-for="b in bottlenecks" :key="b.label" class="bottle-row">
          <div class="b-label">
            <span class="b-name">{{ b.label }}</span>
            <span class="b-val num">{{ b.value }}</span>
          </div>
          <div class="b-bar">
            <span :style="{ width: b.value + '%', background: b.color, boxShadow: '0 0 8px ' + b.color }"></span>
          </div>
          <div class="b-desc">{{ b.desc }}</div>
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
.platform-panel { flex: 1; }
.progress-panel { flex: 1.35; }
.bottleneck-panel { flex: 0.8; }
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

.bottle-row { padding: 3px 2px; }
.b-label {
  display: flex; align-items: baseline; justify-content: space-between;
  margin-bottom: 3px;
}
.b-name { font-size: 11px; color: var(--text-mid); }
.b-val { font-size: 12px; font-weight: 700; color: var(--text-hi); }
.b-bar {
  height: 4px;
  background: rgba(255, 255, 255, 0.07);
  overflow: hidden;
  span { display: block; height: 100%; transition: width 0.8s var(--ease-out); }
}
.b-desc {
  margin-top: 3px;
  font-size: 9px;
  color: var(--text-low);
  line-height: 1.35;
}
</style>
