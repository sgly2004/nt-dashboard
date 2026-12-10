<script setup>
import { onMounted, onUnmounted, ref } from 'vue';
import dayjs from 'dayjs';
import { useDashboardData } from '../../composables/useDashboardData.js';

const { nextDataRefreshLabel } = useDashboardData();

const currentTime = ref('');
const currentDate = ref('');
let timer = null;

const updateTime = () => {
  const now = dayjs();
  currentTime.value = now.format('HH:mm:ss');
  const weekDays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
  currentDate.value = `${now.format('YYYY-MM-DD')} ${weekDays[now.day()]}`;
};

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
    <div class="left">
      <div class="logo">
        <span class="icon"></span>
        <span class="text">岁衍 MaaS</span>
      </div>
      <div class="status">
        <span class="dot"></span>
        <span class="text">系统运行正常</span>
      </div>
    </div>
    
    <div class="center">
      <h1 class="main-title">南通结算中心 · 实时调用监控大屏</h1>
    </div>
    
    <div class="right">
      <div class="right-inner">
        <div class="refresh-hint">
          <span class="refresh-label">距下次数据刷新</span>
          <span class="refresh-value">{{ nextDataRefreshLabel }}</span>
        </div>
        <div class="time-container">
          <span class="time">{{ currentTime }}</span>
          <span class="date">{{ currentDate }}</span>
        </div>
      </div>
    </div>
  </header>
</template>

<style lang="scss" scoped>
.header {
  height: 64px;
  flex-shrink: 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 30px;
  background-color: rgba(6, 16, 38, 0.8);
  border-bottom: 1px solid #113264;
  box-shadow: 0 4px 20px rgba(0, 222, 255, 0.1);
  position: relative;
  z-index: 100;

  .left {
    display: flex;
    align-items: center;
    gap: 30px;
    width: 300px;
    
    .logo {
      display: flex;
      align-items: center;
      gap: 10px;
      
      .icon {
        width: 24px;
        height: 24px;
        background: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%2300DEFF"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>') no-repeat center;
      }
      
      .text {
        font-size: 18px;
        color: #fff;
        font-weight: bold;
      }
    }
    
    .status {
      display: flex;
      align-items: center;
      gap: 8px;
      
      .dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background-color: #00FF7F;
        box-shadow: 0 0 8px #00FF7F;
        animation: breathe 2s infinite ease-in-out;
      }
      
      .text {
        font-size: 14px;
        color: #A0B1CE;
      }
    }
  }

  .center {
    flex: 1;
    display: flex;
    justify-content: center;
    
    .main-title {
      font-size: 32px;
      font-weight: bold;
      background: linear-gradient(to right, #00F5FF, #0084FF);
      -webkit-background-clip: text;
      color: transparent;
      text-shadow: 0 0 10px rgba(0, 245, 255, 0.3);
      letter-spacing: 2px;
      margin: 0;
    }
  }

  .right {
    min-width: 300px;
    display: flex;
    justify-content: flex-end;

    .right-inner {
      display: flex;
      flex-direction: row;
      align-items: center;
      justify-content: flex-end;
      gap: 24px;
    }

    .refresh-hint {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      justify-content: center;
      gap: 2px;
      line-height: 1.2;
      flex-shrink: 0;
      border-right: 1px solid rgba(0, 222, 255, 0.25);
      padding-right: 24px;
      min-height: 48px;

      .refresh-label {
        font-size: 11px;
        color: #8BA2C1;
        letter-spacing: 0.5px;
        white-space: nowrap;
      }

      .refresh-value {
        font-size: 20px;
        font-weight: bold;
        font-family: 'Oswald', 'DingTalk JinBuTi', sans-serif;
        color: #7EFFC4;
        text-shadow: 0 0 8px rgba(126, 255, 196, 0.35);
      }
    }
    
    .time-container {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      justify-content: center;
      gap: 2px;
      min-height: 48px;
      
      .time {
        font-size: 24px;
        color: #00F0FF;
        font-weight: bold;
        font-family: 'Oswald', sans-serif;
      }
      
      .date {
        font-size: 12px;
        color: #A0B1CE;
      }
    }
  }
}

@keyframes breathe {
  0% { opacity: 0.4; box-shadow: 0 0 4px #00FF7F; }
  50% { opacity: 1; box-shadow: 0 0 12px #00FF7F; }
  100% { opacity: 0.4; box-shadow: 0 0 4px #00FF7F; }
}
</style>
