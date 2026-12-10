<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import Header from '../components/layout/Header.vue';
import TopCards from '../components/layout/TopCards.vue';
import LeftPanel from '../components/layout/LeftPanel.vue';
import CenterMap from '../components/layout/CenterMap.vue';
import RightPanel from '../components/layout/RightPanel.vue';
import BottomPanel from '../components/layout/BottomPanel.vue';

// 大屏按固定分辨率设计，再等比缩放到当前视口。
// 这样在任何屏幕上布局都完全一致，不会因窗口大小出现裁切或换行。
const DESIGN_W = 1920;
const DESIGN_H = 1080;
const scale = ref(1);

function updateScale() {
  const s = Math.min(window.innerWidth / DESIGN_W, window.innerHeight / DESIGN_H);
  scale.value = s > 1 ? Math.min(s, 1.35) : s;
}

onMounted(() => {
  updateScale();
  window.addEventListener('resize', updateScale);
});

onUnmounted(() => {
  window.removeEventListener('resize', updateScale);
});
</script>

<template>
  <div class="screen-wrap">
    <div class="screen" :style="{ transform: 'scale(' + scale + ')' }">
      <div class="bg-grid"></div>
      <div class="bg-glow"></div>
      <div class="scanlines"></div>

      <Header />

      <TopCards />

      <main class="main-content">
        <LeftPanel />
        <CenterMap />
        <RightPanel />
      </main>

      <BottomPanel />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.screen-wrap {
  position: relative;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #03050c;
}

.screen {
  position: relative;
  width: 1920px;
  height: 1080px;
  flex-shrink: 0;
  transform-origin: center center;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  background: var(--bg-void);
}

/* 背景网格 */
.bg-grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(0, 240, 255, 0.04) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 240, 255, 0.04) 1px, transparent 1px);
  background-size: 60px 60px;
  pointer-events: none;
}

/* 背景辉光 */
.bg-glow {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse 60% 40% at 50% -10%, rgba(255, 45, 149, 0.15), transparent 70%),
    radial-gradient(ellipse 55% 45% at 10% 55%, rgba(0, 240, 255, 0.1), transparent 70%),
    radial-gradient(ellipse 45% 40% at 90% 50%, rgba(168, 85, 247, 0.11), transparent 70%);
  pointer-events: none;
}

/* CRT 扫描线 */
.scanlines {
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(
    180deg,
    rgba(255, 255, 255, 0.018) 0px,
    rgba(255, 255, 255, 0.018) 1px,
    transparent 1px,
    transparent 3px
  );
  pointer-events: none;
  z-index: 20;
  mix-blend-mode: overlay;
}

.main-content {
  position: relative;
  z-index: 1;
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 430px minmax(0, 1fr) 470px;
  grid-template-rows: minmax(0, 1fr);
  gap: 14px;
  padding: 6px 16px 10px;
}

.main-content > * {
  min-width: 0;
  min-height: 0;
}
</style>
