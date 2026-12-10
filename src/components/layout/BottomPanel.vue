<script setup>
import { useDashboardData } from '../../composables/useDashboardData.js';

const { activeNotifications } = useDashboardData();

const formatNotification = (text) => {
  const match = text.match(/\[(.*?)\]\s*(.*)/);
  if (match) {
    return `<span class="time">[${match[1]}]</span> <span class="content">${match[2]}</span>`;
  }
  return text;
};
</script>

<template>
  <div class="bottom-panel">
    <div class="notifications">
      <span class="notify-label">系统通知</span>
      <div class="marquee-container">
        <marquee behavior="scroll" direction="left" scrollamount="5">
          <template v-for="(note, index) in activeNotifications" :key="index">
            <span class="note-item" v-html="formatNotification(note)"></span>
            <span v-if="index < activeNotifications.length - 1" class="divider">  ·  </span>
          </template>
        </marquee>
      </div>
    </div>
  </div>
</template>

<style lang="scss">
.note-item {
  .time { color: #00DEFF; margin-right: 6px; font-family: 'Oswald', sans-serif; }
  .content { color: #A0B1CE; }
}
</style>

<style lang="scss" scoped>
.bottom-panel {
  height: 40px;
  flex-shrink: 0;
  padding: 0 20px;

  .notifications {
    height: 100%;
    display: flex;
    align-items: center;
    background: linear-gradient(to right, transparent, rgba(0, 114, 255, 0.08), transparent);
    border-top: 1px solid rgba(0, 222, 255, 0.15);

    .notify-label {
      flex-shrink: 0;
      font-size: 13px;
      color: #00DEFF;
      font-weight: bold;
      padding-right: 16px;
      border-right: 1px solid rgba(0, 222, 255, 0.3);
      margin-right: 16px;
    }

    .marquee-container {
      flex: 1;
      overflow: hidden;
      font-size: 13px;

      .divider {
        color: rgba(0, 222, 255, 0.3);
        margin: 0 8px;
      }
    }
  }
}
</style>
