<script setup>
import { computed } from 'vue';
import { dashboardMockData } from '../../mock/index.js';
import { useDashboardData } from '../../composables/useDashboardData.js';

const { topMetrics } = dashboardMockData;
const {
  totalInvocationsWan,
  totalTokensBillion,
  activeCustomers,
  concurrentRequests
} = useDashboardData();

const metrics = computed(() => [
  { key: 'totalInvocations', label: '总调用量 (今日)', value: totalInvocationsWan.value, unit: '万', trend: topMetrics.totalInvocations.trend, color: '#00F5FF', format: (v) => v.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) },
  { key: 'totalTokens', label: '总消耗 Token (今日)', value: totalTokensBillion.value, unit: '亿', trend: topMetrics.totalTokens.trend, color: '#207BFF', format: (v) => v.toLocaleString('zh-CN', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) },
  { key: 'activeCustomers', label: '活跃客户 (今日)', value: activeCustomers.value, trend: topMetrics.activeCustomers.trend, color: '#00F5FF', format: (v) => v.toLocaleString() },
  { key: 'successRate', label: '请求成功率 (今日)', value: topMetrics.successRate.value, unit: '%', trend: topMetrics.successRate.trend, color: '#00FF7F' },
  { key: 'avgResponseTime', label: '平均响应时间 (今日)', value: topMetrics.avgResponseTime.value, unit: 'ms', trend: topMetrics.avgResponseTime.trend, color: '#207BFF' },
  { key: 'concurrentRequests', label: '并发请求数 (今日最高)', value: concurrentRequests.value, trend: topMetrics.concurrentRequests.trend, color: '#00F5FF', format: (v) => v.toLocaleString() }
]);
</script>

<template>
  <div class="top-cards">
    <div v-for="item in metrics" :key="item.key" class="card">
      <div class="card-header">
        <span class="icon" :class="item.key"></span>
        <span class="label">{{ item.label }}</span>
      </div>
      <div class="card-content">
        <div class="value-container">
          <span class="value" :style="{ color: item.color }">{{ item.format ? item.format(item.value) : item.value }}</span>
          <span v-if="item.unit" class="unit">{{ item.unit }}</span>
        </div>
        <div class="trend" :class="item.trend > 0 ? 'up' : 'down'">
          <span class="text">较昨日</span>
          <span class="sign">{{ item.trend > 0 ? '+' : '' }}{{ item.trend }}%</span>
          <span class="arrow">{{ item.trend > 0 ? '↑' : '↓' }}</span>
        </div>
      </div>
      <div class="card-bg"></div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.top-cards {
  flex-shrink: 0;
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding: 10px 20px;
  
  .card {
    flex: 1;
    position: relative;
    padding: 10px 14px;
    background: linear-gradient(to bottom, rgba(0, 114, 255, 0.1), rgba(0, 114, 255, 0.02));
    border: 1px solid rgba(0, 222, 255, 0.3);
    border-radius: 8px;
    overflow: hidden;
    
    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 2px;
      background: linear-gradient(to right, transparent, #00DEFF, transparent);
    }
    
    .card-header {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 6px;
      
      .icon {
        width: 16px;
        height: 16px;
        border-radius: 50%;
        background-color: rgba(0, 222, 255, 0.2);
        display: inline-block;
      }
      
      .label {
        font-size: 14px;
        color: #A0B1CE;
      }
    }
    
    .card-content {
      display: flex;
      flex-direction: column;
      gap: 8px;
      
      .value-container {
        display: flex;
        align-items: baseline;
        gap: 4px;
        
        .value {
          font-size: 26px;
          font-weight: bold;
          font-family: 'Oswald', 'DingTalk JinBuTi', sans-serif;
          text-shadow: 0 0 10px rgba(0, 245, 255, 0.3);
        }
        
        .unit {
          font-size: 14px;
          color: #A0B1CE;
        }
      }
      
      .trend {
        display: flex;
        align-items: center;
        gap: 4px;
        font-size: 12px;
        
        .text {
          color: #8BA2C1;
        }
        
        &.up {
          .sign, .arrow { color: #FF4D4F; }
        }
        
        &.down {
          .sign, .arrow { color: #00C95A; }
        }
      }
    }
    
    .card-bg {
      position: absolute;
      bottom: 0;
      right: 0;
      width: 60px;
      height: 40px;
      background: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 50"><path d="M0 50 L20 30 L40 40 L60 20 L80 35 L100 10 L100 50 Z" fill="rgba(0,222,255,0.05)"/></svg>') no-repeat bottom right;
      background-size: cover;
    }
  }
}
</style>
