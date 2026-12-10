<script setup>
import { onMounted, ref, shallowRef, onUnmounted, watch, nextTick } from 'vue';
import * as echarts from 'echarts';
import { dashboardMockData } from '../../mock/index.js';
import { useDashboardData } from '../../composables/useDashboardData.js';

const { statusDistribution } = dashboardMockData;
const {
  topCitiesData,
  trendSeries,
  totalInvocationsActual
} = useDashboardData();

const barChartRef = ref(null);
const lineChartRef = ref(null);
const statusChartRef = ref(null);

const charts = shallowRef([]);

const getBarOption = () => {
  const topCities = topCitiesData.value;
  const yAxisData = topCities.map(item => item.name).reverse();
  const seriesData = topCities.map(item => item.value).reverse();
  return {
    grid: { top: 10, right: 80, bottom: 0, left: 60 },
    xAxis: { type: 'value', show: false },
    yAxis: {
      type: 'category',
      data: yAxisData,
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: { color: '#A0B1CE', fontSize: 12 }
    },
    series: [{
      type: 'bar',
      barWidth: 10,
      itemStyle: {
        color: new echarts.graphic.LinearGradient(1, 0, 0, 0, [
          { offset: 0, color: '#00F0FF' },
          { offset: 1, color: '#0052FF' }
        ]),
        borderRadius: [0, 5, 5, 0]
      },
      label: {
        show: true, position: 'right', color: '#FFFFFF', fontSize: 12,
        formatter: (params) => params.value.toLocaleString()
      },
      data: seriesData
    }]
  };
};

const getLineOption = () => {
  const t = trendSeries.value;
  return {
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(6, 16, 38, 0.8)',
      borderColor: '#113264',
      textStyle: { color: '#FFF' }
    },
    legend: {
      data: ['调用量 (万)', 'Token消耗 (万)'],
      textStyle: { color: '#A0B1CE' },
      top: 0, right: 0, icon: 'circle', itemWidth: 8, itemHeight: 8
    },
    grid: { top: 30, right: 10, bottom: 20, left: 40 },
    xAxis: {
      type: 'category', boundaryGap: false, data: t.labels,
      axisLine: { lineStyle: { color: '#113264' } },
      axisLabel: { color: '#A0B1CE' }
    },
    yAxis: {
      type: 'value',
      splitLine: { show: true, lineStyle: { color: 'rgba(255, 255, 255, 0.05)', type: 'dashed' } },
      axisLabel: { color: '#A0B1CE' }
    },
    series: [
      {
        name: '调用量 (万)', type: 'line', smooth: true, symbol: 'none',
        lineStyle: { color: '#00DEFF', width: 2 },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(0, 222, 255, 0.3)' },
            { offset: 1, color: 'rgba(0, 222, 255, 0)' }
          ])
        },
        data: t.invocation
      },
      {
        name: 'Token消耗 (万)', type: 'line', smooth: true, symbol: 'none',
        lineStyle: { color: '#B072FF', width: 2 },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(176, 114, 255, 0.3)' },
            { offset: 1, color: 'rgba(176, 114, 255, 0)' }
          ])
        },
        data: t.token
      }
    ]
  };
};

const getStatusOption = () => ({
  /** 饼图在窄容器内原 center:30% 外径过大导致左侧被裁切；改为正圆心并略缩半径 */
  tooltip: {
    trigger: 'item',
    backgroundColor: 'rgba(6, 16, 38, 0.8)',
    borderColor: '#113264',
    textStyle: { color: '#FFF' },
    formatter: '{b}: {c}%'
  },
  title: {
    show: true,
    text: totalInvocationsActual.value.toLocaleString(),
    subtext: '总请求',
    left: 'center',
    top: 'middle',
    textAlign: 'center',
    textStyle: {
      color: '#FFF',
      fontSize: 16,
      fontWeight: 'bold',
      fontFamily: 'Oswald, "DingTalk JinBuTi", sans-serif'
    },
    subtextStyle: { color: '#8BA2C1', fontSize: 11, fontWeight: 'normal' },
    itemGap: 5
  },
  color: statusDistribution.details.map(i => i.color),
  series: [{
    name: '状态分布', type: 'pie',
    center: ['50%', '50%'],
    radius: ['44%', '60%'],
    avoidLabelOverlap: false,
    label: { show: false },
    labelLine: { show: false },
    data: statusDistribution.details,
    itemStyle: { borderWidth: 2, borderColor: '#061026' }
  }]
});

const initBarChart = () => {
  if (!barChartRef.value) return;
  const chart = echarts.init(barChartRef.value);
  chart.setOption(getBarOption());
  charts.value.push(chart);
};

const initLineChart = () => {
  if (!lineChartRef.value) return;
  const chart = echarts.init(lineChartRef.value);
  chart.setOption(getLineOption());
  charts.value.push(chart);
};

const initStatusChart = () => {
  if (!statusChartRef.value) return;
  const chart = echarts.init(statusChartRef.value);
  chart.setOption(getStatusOption());
  charts.value.push(chart);
};

const updateAllCharts = () => {
  if (charts.value.length < 3) return;
  charts.value[0].setOption(getBarOption());
  charts.value[1].setOption(getLineOption());
  charts.value[2].setOption(getStatusOption());
};

onMounted(() => {
  nextTick(() => {
    initBarChart();
    initLineChart();
    initStatusChart();
  });
  window.addEventListener('resize', handleResize);
});

watch([topCitiesData, trendSeries, totalInvocationsActual], () => {
  nextTick(() => updateAllCharts());
}, { deep: true });

const handleResize = () => {
  charts.value.forEach(c => c.resize());
};

onUnmounted(() => {
  window.removeEventListener('resize', handleResize);
  charts.value.forEach(c => c.dispose());
});
</script>

<template>
  <div class="left-panel">
    <div class="panel-container">
      <div class="panel-title">实时调用流入 TOP10 城市</div>
      <div class="chart-container" ref="barChartRef"></div>
    </div>

    <div class="panel-container">
      <div class="panel-title">请求趋势（近 24 小时）</div>
      <div class="chart-container" ref="lineChartRef"></div>
    </div>

    <div class="panel-container">
      <div class="panel-title">调用状态分布 (今日)</div>
      <div class="chart-wrapper">
        <div class="chart-container status-pie" ref="statusChartRef"></div>
        <div class="legend-list">
          <div v-for="(item, index) in statusDistribution.details" :key="index" class="legend-item">
            <span class="dot" :style="{ backgroundColor: item.color }"></span>
            <span class="name">{{ item.name }}</span>
            <span class="value">{{ item.value.toFixed(2) }}%</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.left-panel {
  width: 430px;
  min-height: 0;
  display: flex;
  flex-direction: column;
  padding-left: 20px;
  gap: 16px;

  .panel-container {
    flex: 1;
    min-height: 0;
    display: flex;
    flex-direction: column;
    margin-bottom: 0;

    .chart-container {
      flex: 1;
      min-height: 0;
      width: 100%;
    }

    .chart-wrapper {
      flex: 1;
      min-height: 0;
      display: flex;
      align-items: center;
      overflow: visible;

      .chart-container.status-pie {
        flex: 6;
        height: 100%;
        min-width: 0;
        min-height: 0;
        overflow: visible;
        box-sizing: border-box;
        padding: 2px 4px 2px 2px;
      }

      .chart-container {
        flex: 6;
        height: 100%;
        min-height: 0;
      }

      .legend-list {
        flex: 4;
        display: flex;
        flex-direction: column;
        gap: 10px;
        padding-right: 10px;

        .legend-item {
          display: flex;
          align-items: center;
          font-size: 13px;

          .dot {
            width: 8px;
            height: 8px;
            border-radius: 50%;
            margin-right: 8px;
            flex-shrink: 0;
          }

          .name { color: #A0B1CE; flex: 1; }
          .value { color: #FFF; font-weight: bold; font-family: 'Oswald', sans-serif; }
        }
      }
    }
  }
}
</style>
