<script setup>
import { onMounted, ref, onUnmounted } from 'vue';
import * as echarts from 'echarts';
import { dashboardMockData } from '../../mock/index.js';
import chinaMapData from '../../assets/china.json';

const { mapData, systemMonitoring } = dashboardMockData;

const mapChartRef = ref(null);
let chart = null;

const monitors = [
  { key: 'apiGateway', label: 'API 网关', value: systemMonitoring.apiGateway.qps, unit: 'OPS' },
  { key: 'scheduling', label: '调度服务', value: systemMonitoring.scheduling.health, unit: '% 健康' },
  { key: 'settlement', label: '结算服务', value: systemMonitoring.settlement.health, unit: '% 健康' },
  { key: 'cacheHit', label: '缓存命中', value: systemMonitoring.cacheHit.rate, unit: '%' },
  { key: 'dbResponse', label: '数据库响应', value: systemMonitoring.dbResponse.ms, unit: 'ms' }
];

const cityCoordinates = {
  '北京': [116.405285, 39.904989],
  '天津': [117.190182, 39.125596],
  '沈阳': [123.429096, 41.796767],
  '郑州': [113.665412, 34.757975],
  '合肥': [117.283042, 31.861191],
  '厦门': [118.089425, 24.479834],
  '深圳': [114.05956, 22.54286],
  '上海': [121.472644, 31.231706],
  '杭州': [120.153576, 30.287459],
  '成都': [104.065735, 30.659462],
  '西安': [108.948024, 34.263161],
  '广州': [113.280637, 23.125178],
  '武汉': [114.298572, 30.584355],
  '重庆': [106.504962, 29.533155],
  '南京': [118.767413, 32.041544],
  '长沙': [112.982279, 28.19409],
  '南通': [120.894291, 32.016212]
};

const nantong = cityCoordinates['南通'];

const initMapChart = () => {
  echarts.registerMap('china', chinaMapData);
  chart = echarts.init(mapChartRef.value);

  // 流入线数据（城市 → 南通），青色
  const inflowLinesData = mapData.inflowLines.map(city => ({
    coords: [cityCoordinates[city], nantong]
  }));

  // 流出线数据（南通 → 资源方城市），绿色
  const outflowLinesData = mapData.outflowLines.map(city => ({
    coords: [nantong, cityCoordinates[city]]
  }));

  // 流入城市散点（不含南通）
  const inflowScatter = mapData.inflowLines.map(name => ({
    name,
    value: cityCoordinates[name].concat([30])
  }));

  // 流出城市散点（资源方，绿色）
  const outflowScatter = mapData.outflowLines.map(name => ({
    name,
    value: cityCoordinates[name].concat([50])
  }));

  // 南通中心点
  const centerData = [{ name: '南通', value: nantong.concat([1000]) }];

  const option = {
    geo: {
      map: 'china',
      zoom: 1.25,
      center: [105, 36],
      label: { show: false },
      itemStyle: {
        areaColor: '#051839',
        borderColor: '#0C4080',
        borderWidth: 1
      },
      emphasis: {
        itemStyle: { areaColor: '#0A2B5E', borderColor: '#00F0FF', borderWidth: 1 },
        label: { show: true, color: '#FFF', fontSize: 12 }
      }
    },
    series: [
      // 流入城市散点（青色）
      {
        type: 'effectScatter',
        coordinateSystem: 'geo',
        zlevel: 2,
        rippleEffect: { scale: 3, brushType: 'stroke' },
        label: { show: true, position: 'right', formatter: '{b}', color: '#89D4F5', fontSize: 11 },
        symbolSize: 4,
        itemStyle: { color: '#00DEFF' },
        data: inflowScatter
      },
      // 流出城市散点（绿色）
      {
        type: 'effectScatter',
        coordinateSystem: 'geo',
        zlevel: 2,
        rippleEffect: { scale: 4, brushType: 'fill' },
        label: { show: true, position: 'right', formatter: '{b}', color: '#7FFFC4', fontSize: 11 },
        symbolSize: 6,
        itemStyle: { color: '#00C95A', shadowBlur: 8, shadowColor: '#00C95A' },
        data: outflowScatter
      },
      // 南通中心（高亮）
      {
        type: 'effectScatter',
        coordinateSystem: 'geo',
        zlevel: 3,
        rippleEffect: { scale: 6, brushType: 'fill' },
        label: {
          show: true, position: 'right', formatter: '{b}',
          color: '#00F0FF', fontSize: 16, fontWeight: 'bold'
        },
        symbolSize: 14,
        itemStyle: { color: '#00F0FF', shadowBlur: 12, shadowColor: '#00F0FF' },
        data: centerData
      },
      // 流入飞线（青色 → 南通）
      {
        type: 'lines',
        zlevel: 1,
        effect: {
          show: true,
          period: 5,
          trailLength: 0.12,
          color: '#00DEFF',
          symbolSize: 3
        },
        lineStyle: {
          color: '#00DEFF',
          width: 1,
          opacity: 0.35,
          curveness: 0.2
        },
        data: inflowLinesData
      },
      // 流出飞线（绿色，从南通出发）
      {
        type: 'lines',
        zlevel: 1,
        effect: {
          show: true,
          period: 3,
          trailLength: 0.15,
          color: '#00C95A',
          symbolSize: 4
        },
        lineStyle: {
          color: '#00C95A',
          width: 1.5,
          opacity: 0.5,
          curveness: 0.25
        },
        data: outflowLinesData
      }
    ]
  };

  chart.setOption(option);
};

onMounted(() => {
  initMapChart();
  window.addEventListener('resize', handleResize);
});

const handleResize = () => {
  if (chart) chart.resize();
};

onUnmounted(() => {
  window.removeEventListener('resize', handleResize);
  if (chart) chart.dispose();
});
</script>

<template>
  <div class="center-map">
    <!-- 地图主体 -->
    <div class="map-container" ref="mapChartRef">
      <!-- 遮住南海诸岛小方框，用标准占位框替代 -->
      <div class="nanhai-mask">
        <span class="nanhai-label">南海<br/>诸岛</span>
      </div>
    </div>

    <!-- 系统监控条（夹在左右面板之间的底部区域）-->
    <div class="monitoring-strip">
      <div class="monitor-card" v-for="item in monitors" :key="item.key">
        <div class="icon-dot"></div>
        <div class="info">
          <div class="label">{{ item.label }}</div>
          <div class="value">{{ item.value }}<span> {{ item.unit }}</span></div>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.center-map {
  flex: 1;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  position: relative;

  .map-container {
    flex: 1;
    min-height: 0;
    width: 100%;
    position: relative;

    // 遮住 ECharts 自动渲染的南海诸岛惯例小框，替换为简洁占位框
    .nanhai-mask {
      position: absolute;
      bottom: 2px;
      right: 2px;
      width: 106px;
      height: 82px;
      background: #061026;
      border: 1px solid #0C4080;
      z-index: 5;
      display: flex;
      align-items: center;
      justify-content: center;

      .nanhai-label {
        font-size: 11px;
        color: #4A6080;
        text-align: center;
        line-height: 1.4;
        letter-spacing: 1px;
      }
    }
  }

  .monitoring-strip {
    flex-shrink: 0;
    height: 80px;
    display: flex;
    align-items: stretch;
    gap: 12px;
    padding: 8px 12px;
    background: rgba(6, 16, 38, 0.7);
    border-top: 1px solid rgba(0, 222, 255, 0.15);

    .monitor-card {
      flex: 1;
      display: flex;
      align-items: center;
      gap: 10px;
      background: rgba(0, 114, 255, 0.08);
      border: 1px solid rgba(0, 222, 255, 0.18);
      border-radius: 6px;
      padding: 0 12px;
      transition: border-color 0.3s;

      &:hover {
        border-color: rgba(0, 222, 255, 0.5);
      }

      .icon-dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: #00C95A;
        box-shadow: 0 0 6px #00C95A;
        flex-shrink: 0;
      }

      .info {
        .label {
          font-size: 11px;
          color: #8BA2C1;
          white-space: nowrap;
        }

        .value {
          font-size: 22px;
          font-weight: bold;
          color: #00F0FF;
          font-family: 'Oswald', sans-serif;
          line-height: 1.2;

          span {
            font-size: 11px;
            color: #A0B1CE;
            font-family: sans-serif;
            font-weight: normal;
          }
        }
      }
    }
  }
}
</style>
