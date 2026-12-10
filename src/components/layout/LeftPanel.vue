<script setup>
import { computed } from 'vue';
import ChartBox from '../charts/ChartBox.vue';
import { CITIES, PRODUCTION_TEAMS } from '../../mock/manju.js';

const cityRows = computed(() => [...CITIES].sort((a, b) => b.monthly - a.monthly));
const teams = computed(() => [...PRODUCTION_TEAMS].sort((a, b) => b.monthly - a.monthly).slice(0, 8));

function barColor(heat) {
  const c1 = heat > 90 ? '#ff2d95' : heat > 80 ? '#a855f7' : '#00f0ff';
  const c2 = heat > 90 ? '#7c3aed' : heat > 80 ? '#5b21b6' : '#0891b2';
  return { type: 'linear', x: 0, y: 0, x2: 1, y2: 0, colorStops: [{ offset: 0, color: c2 }, { offset: 1, color: c1 }] };
}

const cityOption = computed(() => {
  const rows = [...cityRows.value].reverse();
  return {
    grid: { left: 4, right: 44, top: 8, bottom: 2, containLabel: true },
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
      backgroundColor: 'rgba(8, 14, 30, 0.94)',
      borderColor: 'rgba(0, 240, 255, 0.4)',
      textStyle: { color: '#e6f2ff', fontSize: 11 }
    },
    xAxis: {
      type: 'value',
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: { lineStyle: { color: 'rgba(0, 240, 255, 0.07)' } },
      axisLabel: { color: '#5b6f95', fontSize: 9, fontFamily: 'JetBrains Mono' }
    },
    yAxis: {
      type: 'category',
      data: rows.map((r) => r.name),
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: { color: '#9fb3d4', fontSize: 11, fontFamily: 'Noto Sans SC', fontWeight: 500 }
    },
    series: [{
      type: 'bar',
      data: rows.map((r) => ({ value: r.monthly, itemStyle: { color: barColor(r.heat) } })),
      barWidth: 9,
      itemStyle: { borderRadius: [0, 3, 3, 0] },
      label: {
        show: true, position: 'right',
        formatter: '{c} 部',
        color: '#7fe9ff', fontSize: 10, fontFamily: 'JetBrains Mono'
      },
      animationDuration: 900,
      animationEasing: 'cubicOut'
    }]
  };
});
</script>

<template>
  <div class="left-panel">
    <div class="panel city-panel">
      <div class="panel-title">
        <span class="bar"></span>
        <span>六城月产能对比</span>
        <span class="sub">单位：部/月</span>
      </div>
      <div class="panel-body">
        <ChartBox :option="cityOption" />
      </div>
    </div>

    <div class="panel team-panel">
      <div class="panel-title">
        <span class="bar"></span>
        <span>承制团队产能榜</span>
        <span class="sub">TOP 8 / 21</span>
      </div>
      <div class="panel-body list">
        <div v-for="(t, i) in teams" :key="t.name" class="team-row">
          <span class="rank" :class="{ top: i < 3 }">{{ i + 1 }}</span>
          <div class="info">
            <div class="line1">
              <span class="name">{{ t.name }}</span>
              <span class="city">{{ t.city }}</span>
              <span class="genre">{{ t.genre }}</span>
            </div>
            <div class="line2">
              <div class="bar-track">
                <div class="bar-fill" :style="{ width: t.progress + '%' }"></div>
              </div>
              <span class="pct num">{{ t.progress }}%</span>
            </div>
          </div>
          <div class="right">
            <div class="monthly num">{{ t.monthly }}<span>部</span></div>
            <div class="status" :class="t.status">{{ t.status }}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.left-panel {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-height: 0;
}
.city-panel { flex: 1.1; }
.team-panel { flex: 1.4; }
.list {
  display: flex;
  flex-direction: column;
  gap: 5px;
  overflow-y: auto;
}
.team-row {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 5px 7px;
  background: rgba(255, 255, 255, 0.022);
  border-left: 2px solid transparent;
  transition: background var(--dur-fast), border-color var(--dur-fast);
  &:hover {
    background: rgba(0, 240, 255, 0.07);
    border-left-color: var(--neon-cyan);
  }
}
.rank {
  flex-shrink: 0;
  width: 18px; height: 18px;
  display: flex; align-items: center; justify-content: center;
  font-family: var(--font-mono); font-size: 10px; font-weight: 700;
  color: var(--text-low);
  background: rgba(255, 255, 255, 0.05);
}
.rank.top {
  color: #05070f;
  background: var(--neon-cyan);
  box-shadow: 0 0 8px rgba(0, 240, 255, 0.6);
}
.info { flex: 1; min-width: 0; }
.line1 { display: flex; align-items: baseline; gap: 6px; margin-bottom: 3px; }
.name { font-size: 12px; font-weight: 700; color: var(--text-hi); }
.city { font-size: 10px; color: #7fe9ff; }
.genre {
  font-size: 9.5px; color: var(--text-low);
  border: 1px solid rgba(255, 255, 255, 0.12);
  padding: 0 4px; border-radius: 2px;
}
.line2 { display: flex; align-items: center; gap: 6px; }
.bar-track { flex: 1; height: 3px; background: rgba(255, 255, 255, 0.07); overflow: hidden; }
.bar-fill {
  height: 100%;
  background: linear-gradient(90deg, #0891b2, var(--neon-cyan));
  box-shadow: 0 0 6px rgba(0, 240, 255, 0.6);
}
.pct { font-size: 9.5px; color: var(--text-mid); min-width: 30px; text-align: right; }
.right { flex-shrink: 0; text-align: right; }
.monthly {
  font-family: var(--font-display); font-size: 14px; font-weight: 700; color: var(--text-hi);
  span { font-family: var(--font-body); font-size: 9px; color: var(--text-low); margin-left: 1px; }
}
.status { font-size: 9px; margin-top: 1px; }
.status.正常 { color: var(--neon-lime); }
.status.预警 { color: var(--neon-amber); }
</style>
