<script setup>
import { computed, onMounted, ref, shallowRef, onUnmounted, nextTick } from 'vue';
import * as echarts from 'echarts';
import { dashboardMockData } from '../../mock/index.js';
import { useDashboardData } from '../../composables/useDashboardData.js';

const { resourceLoad } = dashboardMockData;
const { modelRankingData, resourceSourcesData } = useDashboardData();

const rightPanelRef = ref(null);
const charts = shallowRef([]);

const maxModelInvocations = computed(() => modelRankingData.value[0]?.invocations || 1);

const rankColors = ['#00DEFF', '#00C95A', '#B072FF', '#4DAAFF', '#FF8C42'];

function providerIconClass(name) {
  if (name.includes('阿里')) return 'ali';
  if (name.includes('字节')) return 'byte';
  if (name.includes('腾讯')) return 'tx';
  return 'other';
}

const initGauges = () => {
  const els = rightPanelRef.value?.querySelectorAll?.('.gauges-container .gauge-chart') || [];
  charts.value.forEach(c => c.dispose());
  charts.value = [];
  els.forEach((el, index) => {
    if (!el || !resourceLoad[index]) return;
    const item = resourceLoad[index];
    const chart = echarts.init(el);
    chart.setOption({
      series: [{
        type: 'gauge',
        startAngle: 200, endAngle: -20, min: 0, max: 100,
        itemStyle: {
          color: item.load > 80 ? '#FF4D4F' : item.load > 60 ? '#FF8C42' : '#00C95A'
        },
        progress: { show: true, roundCap: true, width: 8 },
        pointer: { show: false },
        axisLine: {
          roundCap: true,
          lineStyle: { width: 8, color: [[1, 'rgba(255,255,255,0.08)']] }
        },
        axisTick: { show: false },
        splitLine: { show: false },
        axisLabel: { show: false },
        title: { show: true, offsetCenter: [0, '22%'], color: '#A0B1CE', fontSize: 11 },
        detail: {
          valueAnimation: true, offsetCenter: [0, '-8%'],
          fontSize: 18, fontWeight: 'bold', formatter: '{value}%',
          color: item.load > 80 ? '#FF4D4F' : item.load > 60 ? '#FF8C42' : '#00C95A'
        },
        data: [{ value: item.load, name: item.name.split('·')[0] || item.name }]
      }]
    });
    charts.value.push(chart);
  });
};

onMounted(() => {
  nextTick(() => {
    setTimeout(() => { initGauges(); }, 100);
  });
  window.addEventListener('resize', handleResize);
});

const handleResize = () => {
  charts.value.forEach(c => c.resize());
};

onUnmounted(() => {
  window.removeEventListener('resize', handleResize);
  charts.value.forEach(c => c.dispose());
});
</script>

<template>
  <div class="right-panel" ref="rightPanelRef">

    <div class="panel-container">
      <div class="panel-title">资源来源 (南通 → 资源方)</div>
      <div class="table-container">
        <table class="data-table">
          <thead>
            <tr>
              <th>资源方</th>
              <th>位置</th>
              <th class="right">调用量 (今日)</th>
              <th class="right">占比</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(item, index) in resourceSourcesData" :key="index">
              <td>
                <div class="provider-info">
                  <span class="icon" :class="providerIconClass(item.provider)"></span>
                  {{ item.provider }}
                </div>
              </td>
              <td>{{ item.location }}</td>
              <td class="num">{{ item.invocations.toLocaleString() }}</td>
              <td class="ratio">{{ item.ratio.toFixed(2) }}%</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="panel-container">
      <div class="panel-title">模型调用量排行</div>
      <div class="model-ranking">
        <div v-for="(item, index) in modelRankingData" :key="index" class="rank-item">
          <div class="rank-header">
            <div class="rank-left">
              <span class="rank-no" :class="index < 3 ? 'top' : ''">{{ index + 1 }}</span>
              <span class="name">{{ item.name }}</span>
              <span class="provider">{{ item.provider }}</span>
            </div>
            <div class="rank-right">
              <span class="invocations">{{ item.invocations.toLocaleString() }}</span>
              <span class="share" :style="{ color: rankColors[index] }">{{ item.share.toFixed(2) }}%</span>
            </div>
          </div>
          <div class="progress-bar">
            <div class="progress-fill" :style="{
              width: (item.invocations / maxModelInvocations * 100) + '%',
              background: rankColors[index]
            }"></div>
          </div>
        </div>
      </div>
    </div>

    <div class="panel-container">
      <div class="panel-title">资源负载监测</div>
      <div class="gauges-container">
        <div v-for="(item, index) in resourceLoad.slice(0, 3)" :key="index" class="gauge-wrapper">
          <div class="gauge-chart"></div>
          <div class="gauge-status" :class="item.status === '健康' ? 'healthy' : 'busy'">
            <span class="dot"></span> {{ item.status }}
          </div>
        </div>
      </div>
    </div>

  </div>
</template>

<style lang="scss" scoped>
.right-panel {
  width: 430px;
  min-height: 0;
  display: flex;
  flex-direction: column;
  padding-right: 20px;
  gap: 14px;

  .panel-container {
    flex: 1;
    min-height: 0;
    display: flex;
    flex-direction: column;
    margin-bottom: 0;

    .table-container {
      flex: 1;
      overflow: hidden;

      .data-table {
        width: 100%;
        border-collapse: collapse;
        font-size: 12px;

        th {
          background-color: rgba(0, 114, 255, 0.1);
          color: #8BA2C1;
          padding: 7px 6px;
          text-align: left;
          font-weight: normal;
          &.right { text-align: right; }
        }

        td {
          padding: 9px 6px;
          color: #E0E0E0;
          border-bottom: 1px dashed rgba(255, 255, 255, 0.05);

          .provider-info {
            display: flex;
            align-items: center;
            gap: 5px;
            .icon {
              width: 10px; height: 10px; border-radius: 50%;
              display: inline-block; flex-shrink: 0;
              &.ali  { background-color: #FF6A00; }
              &.byte { background-color: #2F88FF; }
              &.tx   { background-color: #00A4FF; }
              &.other{ background-color: #8BA2C1; }
            }
          }

          &.num   { text-align: right; font-family: 'Oswald', sans-serif; color: #FFF; }
          &.ratio { text-align: right; color: #00DEFF; }
        }

        tbody tr:hover { background: rgba(0, 222, 255, 0.05); }
      }
    }

    .model-ranking {
      flex: 1;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      justify-content: space-around;
      padding: 4px 0;

      .rank-item {
        .rank-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 5px;

          .rank-left {
            display: flex;
            align-items: center;
            gap: 6px;

            .rank-no {
              width: 18px; height: 18px; border-radius: 3px;
              background: rgba(255,255,255,0.08);
              display: flex; align-items: center; justify-content: center;
              font-size: 11px; color: #8BA2C1; font-weight: bold;
              flex-shrink: 0;
              &.top { background: rgba(0, 222, 255, 0.2); color: #00DEFF; }
            }

            .name { font-size: 13px; color: #E0E0E0; font-weight: bold; }
            .provider { font-size: 11px; color: #8BA2C1; }
          }

          .rank-right {
            display: flex;
            gap: 8px;
            align-items: baseline;
            .invocations { font-size: 13px; color: #FFF; font-family: 'Oswald', sans-serif; }
            .share { font-size: 12px; }
          }
        }

        .progress-bar {
          height: 4px;
          background: rgba(255, 255, 255, 0.08);
          border-radius: 2px;
          overflow: hidden;
          .progress-fill {
            height: 100%; border-radius: 2px; transition: width 0.8s ease;
          }
        }
      }
    }

    .gauges-container {
      flex: 1;
      min-height: 0;
      display: flex;
      justify-content: space-between;
      align-items: stretch;

      .gauge-wrapper {
        flex: 1;
        display: flex;
        flex-direction: column;
        align-items: center;

        .gauge-chart { width: 100%; flex: 1; min-height: 0; }

        .gauge-status {
          font-size: 11px;
          display: flex;
          align-items: center;
          gap: 4px;
          padding-bottom: 6px;

          .dot { width: 6px; height: 6px; border-radius: 50%; }
          &.healthy { color: #00C95A; .dot { background: #00C95A; } }
          &.busy    { color: #FF8C42; .dot { background: #FF8C42; } }
        }
      }
    }
  }
}
</style>
