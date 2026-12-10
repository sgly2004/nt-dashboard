<script setup>
import { computed } from 'vue';
import CountUp from '../charts/CountUp.vue';
import { TOTALS } from '../../mock/manju.js';

const cards = computed(() => [
  { key: 'titles', label: '在制剧目总数', value: TOTALS.activeTitles, unit: '部', delta: '+12.5%', up: true, accent: '#00f0ff',
    icon: 'M4 6h16v12H4z M9 9l6 6 M15 9l-6 6' },
  { key: 'capacity', label: '六城月产能', value: TOTALS.monthlyCapacity, unit: '部/月', delta: '+8.2%', up: true, accent: '#a855f7',
    icon: 'M4 18V9 M10 18V5 M16 18v-6 M22 18v-9' },
  { key: 'eps', label: '在制集数', value: TOTALS.onlineEpisodes, unit: '集', delta: '+5.9%', up: true, accent: '#22c55e',
    icon: 'M3 6h18v12H3z M7 10h4 M7 14h8' },
  { key: 'heat', label: '累计上线热度', value: TOTALS.totalHeat, unit: '万', delta: '+21.3%', up: true, accent: '#ff2d95',
    icon: 'M12 3l2.6 6.3 6.8.5-5.2 4.5 1.6 6.6L12 17.3 6.2 20.9l1.6-6.6L2.6 9.8l6.8-.5z' },
  { key: 'headcount', label: '承制人力', value: TOTALS.headcount, unit: '人', delta: '+3.4%', up: true, accent: '#fbbf24',
    icon: 'M9 11a3 3 0 100-6 3 3 0 000 6z M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6 M16 11a2.5 2.5 0 100-5 M18 20c0-2.5-.8-4.4-2.2-5.6' },
  { key: 'cycle', label: '平均制作周期', value: TOTALS.avgCycle, unit: '天', decimals: 1, delta: '-1.8天', up: false, accent: '#38bdf8',
    icon: 'M12 7v5l3 2 M21 12a9 9 0 11-18 0 9 9 0 0118 0z' }
]);
</script>

<template>
  <section class="top-cards">
    <div v-for="c in cards" :key="c.key" class="card" :style="{ '--accent': c.accent }">
      <div class="card-glow"></div>
      <div class="card-top">
        <svg class="card-icon" viewBox="0 0 24 24" aria-hidden="true">
          <path :d="c.icon" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        <span class="card-label">{{ c.label }}</span>
      </div>
      <div class="card-value">
        <CountUp :value="c.value" :decimals="c.decimals || 0" />
        <span class="card-unit">{{ c.unit }}</span>
      </div>
      <div class="card-foot">
        <span class="delta" :class="c.up ? 'up' : 'down'">
          <svg class="delta-arrow" viewBox="0 0 10 10" aria-hidden="true">
            <path d="M5 2l3.5 5h-7z" fill="currentColor" />
          </svg>
          {{ c.delta }}
        </span>
        <span class="vs">较上周</span>
      </div>
      <span class="corner"></span>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.top-cards {
  flex-shrink: 0;
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 10px;
  padding: 10px 12px 4px;
}
.card {
  position: relative;
  padding: 9px 12px 8px;
  background: linear-gradient(145deg, rgba(255, 255, 255, 0.045), transparent 55%), var(--bg-panel);
  border: 1px solid rgba(255, 255, 255, 0.07);
  border-top: 1px solid color-mix(in srgb, var(--accent) 55%, transparent);
  overflow: hidden;
  transition: transform var(--dur-mid) var(--ease-out), border-color var(--dur-mid);
  &:hover {
    transform: translateY(-3px);
    border-color: color-mix(in srgb, var(--accent) 45%, transparent);
    box-shadow: 0 8px 26px rgba(0, 0, 0, 0.5), 0 0 18px color-mix(in srgb, var(--accent) 22%, transparent);
  }
}
.card-glow {
  position: absolute;
  top: -40px; right: -30px;
  width: 90px; height: 90px;
  border-radius: 50%;
  background: radial-gradient(circle, color-mix(in srgb, var(--accent) 26%, transparent), transparent 70%);
  filter: blur(6px);
  pointer-events: none;
}
.card-top { display: flex; align-items: center; gap: 6px; }
.card-icon {
  width: 14px; height: 14px;
  color: var(--accent);
  filter: drop-shadow(0 0 5px color-mix(in srgb, var(--accent) 70%, transparent));
}
.card-label { font-size: 11.5px; color: var(--text-mid); letter-spacing: 0.06em; }
.card-value {
  display: flex; align-items: baseline; gap: 4px;
  margin: 4px 0 3px;
  font-family: var(--font-display);
  font-size: 27px; font-weight: 700; line-height: 1;
  color: var(--text-hi);
  text-shadow: 0 0 14px color-mix(in srgb, var(--accent) 45%, transparent);
}
.card-unit {
  font-family: var(--font-body);
  font-size: 11px; font-weight: 400;
  color: var(--text-low);
  text-shadow: none;
}
.card-foot { display: flex; align-items: center; gap: 6px; font-size: 10px; }
.delta { display: inline-flex; align-items: center; gap: 2px; font-family: var(--font-mono); font-weight: 500; }
.delta.up { color: var(--neon-lime); }
.delta.down { color: var(--neon-cyan); }
.delta.down .delta-arrow { transform: rotate(180deg); }
.delta-arrow { width: 8px; height: 8px; }
.vs { color: var(--text-low); }
.corner {
  position: absolute; bottom: 0; right: 0;
  width: 0; height: 0;
  border-style: solid;
  border-width: 0 0 11px 11px;
  border-color: transparent transparent color-mix(in srgb, var(--accent) 40%, transparent) transparent;
}
</style>
