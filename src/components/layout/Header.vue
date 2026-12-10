<script setup>
import { onMounted, onUnmounted, ref, computed } from 'vue';
import dayjs from 'dayjs';
import { CITIES, TOTALS } from '../../mock/manju.js';

const currentTime = ref('');
const currentDate = ref('');
let timer = null;

const updateTime = () => {
  const now = dayjs();
  currentTime.value = now.format('HH:mm:ss');
  currentDate.value = now.format('YYYY-MM-DD');
};

const onlineCount = computed(() => TOTALS.teams + 3);

onMounted(() => {
  updateTime();
  timer = setInterval(updateTime, 1000);
});

onUnmounted(() => {
  if (timer) clearInterval(timer);
});
</script>

<template>
  <header class="header">
    <div class="header-side left">
      <div class="brand">
        <svg class="brand-mark" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 7h16v10H4z" fill="none" stroke="currentColor" stroke-width="1.6" />
          <path d="M4 7l3.2 4L4 15M20 7l-3.2 4L20 15" fill="none" stroke="currentColor" stroke-width="1.6" />
          <circle cx="12" cy="11" r="2.4" fill="currentColor" />
        </svg>
        <div class="brand-text">
          <div class="brand-name">岁衍 MaaS</div>
          <div class="brand-sub">MANJU PRODUCTION NETWORK</div>
        </div>
      </div>
      <div class="status-chip">
        <span class="pulse-dot"></span>
        <span>六城链路正常</span>
      </div>
    </div>

    <div class="header-center">
      <h1 class="title" data-text="漫剧综合看板">漫剧综合看板</h1>
      <div class="title-sub">承制 · 分发 · 上线 全链路运营态势</div>
    </div>

    <div class="header-side right">
      <div class="city-chips">
        <span
          v-for="c in CITIES"
          :key="c.name"
          class="chip"
          :class="c.role.includes('分发') ? 'role-dist' : 'role-prod'"
        >{{ c.name }}</span>
      </div>
      <div class="clock">
        <div class="time num">{{ currentTime }}</div>
        <div class="date num">{{ currentDate }}</div>
      </div>
      <div class="online">
        <div class="online-value num">{{ onlineCount }}</div>
        <div class="online-label">在线团队</div>
      </div>
    </div>
  </header>
</template>

<style lang="scss" scoped>
.header {
  position: relative;
  flex-shrink: 0;
  height: 74px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 18px;
  background:
    linear-gradient(180deg, rgba(0, 240, 255, 0.1), transparent 70%),
    linear-gradient(90deg, rgba(255, 45, 149, 0.07), transparent 35%, transparent 65%, rgba(0, 240, 255, 0.07));
  border-bottom: 1px solid rgba(0, 240, 255, 0.28);
  box-shadow: 0 6px 26px rgba(0, 0, 0, 0.55);
  overflow: hidden;

  &::after {
    content: '';
    position: absolute;
    left: -30%;
    bottom: -1px;
    width: 40%;
    height: 2px;
    background: linear-gradient(90deg, transparent, var(--neon-cyan), transparent);
    animation: sweep 6s linear infinite;
  }
}

@keyframes sweep {
  0% { left: -40%; }
  100% { left: 110%; }
}

.header-side {
  display: flex;
  align-items: center;
  gap: 14px;
  flex: 1;
  min-width: 0;
}
.header-side.right {
  justify-content: flex-end;
}

.brand {
  display: flex;
  align-items: center;
  gap: 9px;
}
.brand-mark {
  width: 30px;
  height: 30px;
  color: var(--neon-cyan);
  filter: drop-shadow(0 0 6px rgba(0, 240, 255, 0.8));
}
.brand-name {
  font-family: var(--font-display);
  font-size: 15px;
  font-weight: 900;
  letter-spacing: 0.04em;
  color: var(--text-hi);
  text-shadow: 0 0 10px rgba(0, 240, 255, 0.5);
}
.brand-sub {
  font-family: var(--font-mono);
  font-size: 8.5px;
  letter-spacing: 0.14em;
  color: var(--text-low);
  margin-top: 2px;
}

.status-chip {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 5px 11px;
  font-size: 11px;
  color: var(--neon-lime);
  border: 1px solid rgba(34, 197, 94, 0.35);
  background: rgba(34, 197, 94, 0.08);
  border-radius: 2px;
}
.pulse-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--neon-lime);
  box-shadow: 0 0 8px var(--neon-lime);
  animation: pulse-glow 1.6s ease-in-out infinite;
}

.header-center {
  flex-shrink: 0;
  text-align: center;
  position: relative;
  padding: 0 30px;
}

.title {
  position: relative;
  font-family: var(--font-display);
  font-size: 30px;
  font-weight: 900;
  letter-spacing: 0.16em;
  color: #fff;
  text-shadow:
    0 0 12px rgba(0, 240, 255, 0.85),
    0 0 34px rgba(255, 45, 149, 0.45);
  line-height: 1.1;
}
.title::before,
.title::after {
  content: attr(data-text);
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  overflow: hidden;
}
.title::before {
  color: var(--neon-magenta);
  clip-path: inset(0 0 62% 0);
  animation: glitch-a 3.2s infinite steps(2);
}
.title::after {
  color: var(--neon-cyan);
  clip-path: inset(58% 0 0 0);
  animation: glitch-b 2.7s infinite steps(2);
}
@keyframes glitch-a {
  0%, 88%, 100% { transform: translate(0); }
  90% { transform: translate(-2px, -1px); }
  93% { transform: translate(2px, 1px); }
}
@keyframes glitch-b {
  0%, 90%, 100% { transform: translate(0); }
  92% { transform: translate(2px, 1px); }
  95% { transform: translate(-2px, -1px); }
}

.title-sub {
  margin-top: 3px;
  font-size: 10.5px;
  letter-spacing: 0.3em;
  color: var(--text-low);
  font-family: var(--font-mono);
}

.city-chips {
  display: flex;
  gap: 5px;
  flex-wrap: wrap;
  max-width: 330px;
}
.chip {
  font-size: 10.5px;
  padding: 3px 8px;
  border-radius: 2px;
  letter-spacing: 0.06em;
  border: 1px solid transparent;
}
.chip.role-prod {
  color: #7fe9ff;
  border-color: rgba(0, 240, 255, 0.3);
  background: rgba(0, 240, 255, 0.07);
}
.chip.role-dist {
  color: #ff8dc4;
  border-color: rgba(255, 45, 149, 0.32);
  background: rgba(255, 45, 149, 0.07);
}

.clock {
  text-align: right;
}
.time {
  font-family: var(--font-display);
  font-size: 21px;
  font-weight: 700;
  color: var(--neon-cyan);
  text-shadow: var(--glow-cyan);
  line-height: 1;
}
.date {
  font-size: 10px;
  color: var(--text-low);
  margin-top: 3px;
}

.online {
  text-align: center;
  padding: 5px 12px;
  border-left: 1px solid rgba(0, 240, 255, 0.2);
}
.online-value {
  font-family: var(--font-display);
  font-size: 19px;
  font-weight: 700;
  color: var(--neon-magenta);
  text-shadow: var(--glow-magenta);
  line-height: 1;
}
.online-label {
  font-size: 10px;
  color: var(--text-low);
  margin-top: 3px;
}
</style>
