<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue';
import { NOTICES, POLICIES } from '../../mock/manju.js';

const now = ref(new Date());
let timer = null;

onMounted(() => {
  timer = setInterval(() => (now.value = new Date()), 1000);
});
onUnmounted(() => {
  if (timer) clearInterval(timer);
});

// 当前小时已过的通知
const activeNotices = computed(() => {
  const m = now.value.getMinutes();
  return NOTICES.filter((n) => n.minute <= m);
});

// 跑马灯内容：复制一份用于无缝滚动
const marqueeItems = computed(() => [...activeNotices.value, ...activeNotices.value]);
</script>

<template>
  <div class="bottom-panel">
    <div class="notice-bar">
      <div class="notice-label">
        <svg class="notice-icon" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 10v4h3l5 4V6L7 10H4z" fill="currentColor" />
          <path d="M16 9a4 4 0 010 6 M19 6a8 8 0 010 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
        </svg>
        <span>实时动态</span>
      </div>
      <div class="marquee">
        <div class="marquee-inner">
          <span v-for="(n, i) in marqueeItems" :key="i" class="notice-item">
            <i class="tag" :style="{ color: n.color, borderColor: n.color }">{{ n.tag }}</i>
            <span class="txt">{{ n.text }}</span>
          </span>
        </div>
      </div>
    </div>

    <div class="policy-row">
      <div v-for="p in POLICIES" :key="p.city" class="policy">
        <div class="p-city">{{ p.city }}</div>
        <div class="p-body">
          <div class="p-name">{{ p.name }}</div>
          <div class="p-detail">{{ p.detail }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.bottom-panel {
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.notice-bar {
  display: flex;
  align-items: center;
  height: 34px;
  background: linear-gradient(90deg, rgba(255, 45, 149, 0.12), rgba(0, 240, 255, 0.06) 55%, transparent);
  border: 1px solid rgba(255, 45, 149, 0.22);
  border-left: 2px solid var(--neon-magenta);
  overflow: hidden;
}
.notice-label {
  flex-shrink: 0;
  display: flex; align-items: center; gap: 6px;
  height: 100%;
  padding: 0 12px;
  font-family: var(--font-display);
  font-size: 12px; font-weight: 700;
  letter-spacing: 0.1em;
  color: var(--neon-magenta);
  text-shadow: var(--glow-magenta);
  background: rgba(255, 45, 149, 0.1);
}
.notice-icon { width: 14px; height: 14px; }

.marquee {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  mask-image: linear-gradient(90deg, transparent, #000 2%, #000 96%, transparent);
}
.marquee-inner {
  display: inline-flex;
  gap: 30px;
  white-space: nowrap;
  animation: marquee 46s linear infinite;
  will-change: transform;
}
.marquee:hover .marquee-inner { animation-play-state: paused; }
.notice-item {
  display: inline-flex; align-items: center; gap: 7px;
  font-size: 11.5px;
  color: var(--text-mid);
}
.tag {
  font-size: 9px;
  font-style: normal;
  padding: 1px 5px;
  border: 1px solid;
  border-radius: 2px;
  opacity: 0.9;
}
.txt { color: #c3d4ee; }

.policy-row {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 8px;
}
.policy {
  display: flex;
  gap: 8px;
  min-width: 0;
  padding: 6px 9px;
  background: var(--bg-panel);
  border: 1px solid rgba(0, 240, 255, 0.1);
  transition: border-color var(--dur-fast), transform var(--dur-fast);
  &:hover {
    border-color: rgba(0, 240, 255, 0.35);
    transform: translateY(-2px);
  }
}
.p-city {
  flex-shrink: 0;
  font-family: var(--font-display);
  font-size: 13px; font-weight: 700;
  color: var(--neon-cyan);
  text-shadow: var(--glow-cyan);
  line-height: 1.2;
}
.p-body { min-width: 0; }
.p-name {
  font-size: 10.5px; font-weight: 700;
  color: var(--text-hi);
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.p-detail {
  margin-top: 2px;
  font-size: 9px;
  color: var(--text-low);
  line-height: 1.35;
}
</style>
