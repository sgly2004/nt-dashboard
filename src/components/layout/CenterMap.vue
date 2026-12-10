<script setup>
import { computed } from 'vue';
import * as echarts from 'echarts';
import ChartBox from '../charts/ChartBox.vue';
import chinaMapData from '../../assets/china.json';
import { CITIES, TITLES } from '../../mock/manju.js';

// ECharts 地图必须先注册，否则 geo 组件不会渲染
echarts.registerMap('china', chinaMapData);

const hub = { name: '南通', coord: [120.894, 32.016] };

// 承制飞线：各承制城市 → 南通（承制产能汇流）
const prodLines = computed(() =>
  CITIES.filter((c) => c.name !== '南通').map((c) => ({
    coords: [c.coord, hub.coord],
    lineStyle: {
      color: '#00f0ff',
      width: c.role.includes('分发') ? 2 : 1.2,
      opacity: 0.45
    }
  }))
);

// 分发飞线：南通 → 各分发城市
const distLines = computed(() =>
  CITIES.filter((c) => c.role.includes('分发') && c.name !== '南通').map((c) => ({
    coords: [hub.coord, c.coord],
    lineStyle: { color: '#ff2d95', width: 1.6, opacity: 0.5 }
  }))
);

const mapOption = computed(() => {
  const maxMonthly = Math.max(...CITIES.map((c) => c.monthly));

  return {
    backgroundColor: 'transparent',
    geo: {
      map: 'china',
      roam: false,
      zoom: 1.22,
      center: [107, 33],
      label: { show: false },
      itemStyle: {
        areaColor: '#070f22',
        borderColor: 'rgba(0, 240, 255, 0.22)',
        borderWidth: 1,
        shadowColor: 'rgba(0, 240, 255, 0.28)',
        shadowBlur: 12
      },
      emphasis: {
        disabled: true
      }
    },
    series: [
      {
        type: 'lines',
        coordinateSystem: 'geo',
        zlevel: 1,
        effect: {
          show: true,
          period: 4,
          trailLength: 0.22,
          symbol: 'arrow',
          symbolSize: 5,
          color: '#00f0ff'
        },
        lineStyle: { curveness: 0.22 },
        data: prodLines.value
      },
      {
        type: 'lines',
        coordinateSystem: 'geo',
        zlevel: 1,
        effect: {
          show: true,
          period: 3,
          trailLength: 0.26,
          symbol: 'arrow',
          symbolSize: 6,
          color: '#ff2d95'
        },
        lineStyle: { curveness: 0.28 },
        data: distLines.value
      },
      {
        name: '城市',
        type: 'effectScatter',
        coordinateSystem: 'geo',
        zlevel: 3,
        rippleEffect: { scale: 3.4, brushType: 'stroke' },
        symbolSize: (val) => 8 + (val[2] / maxMonthly) * 16,
        label: {
          show: true,
          position: 'right',
          distance: 6,
          formatter: (p) => p.name + '  ' + p.value[2] + '部',
          color: '#dff4ff',
          fontSize: 10.5,
          fontFamily: 'JetBrains Mono',
          textShadowColor: '#04070f',
          textShadowBlur: 6
        },
        itemStyle: {
          color: (p) => (p.data.heat > 90 ? '#ff2d95' : p.data.heat > 80 ? '#a855f7' : '#00f0ff'),
          shadowBlur: 14,
          shadowColor: (p) => (p.data.heat > 90 ? '#ff2d95' : p.data.heat > 80 ? '#a855f7' : '#00f0ff')
        },
        data: CITIES.map((c) => ({
          name: c.name,
          value: c.coord.concat([c.monthly]),
          heat: c.heat
        }))
      },
      {
        name: '总部',
        type: 'effectScatter',
        coordinateSystem: 'geo',
        zlevel: 4,
        rippleEffect: { scale: 6, brushType: 'fill' },
        symbolSize: 17,
        label: {
          show: true,
          position: 'bottom',
          distance: 8,
          formatter: '南通 · 总部',
          color: '#ffffff',
          fontSize: 12,
          fontWeight: 700,
          textShadowColor: '#04070f',
          textShadowBlur: 8
        },
        itemStyle: {
          color: '#00f0ff',
          shadowBlur: 22,
          shadowColor: '#00f0ff',
          borderColor: '#ffffff',
          borderWidth: 1.5
        },
        data: [{ name: '南通', value: hub.coord.concat([26]) }]
      }
    ]
  };
});

// 城市速览卡片
const cityCards = computed(() =>
  [...CITIES].sort((a, b) => b.monthly - a.monthly)
);
</script>

<template>
  <div class="center-map">
    <div class="map-head">
      <div class="map-legend">
        <span class="lg"><i class="dot prod"></i>承制城市</span>
        <span class="lg"><i class="dot dist"></i>承制+分发</span>
        <span class="lg"><i class="dash prod"></i>产能汇流</span>
        <span class="lg"><i class="dash dist"></i>分发通道</span>
      </div>
      <div class="map-stat">
        重点剧目 <b class="num">{{ TITLES.length }}</b> 部 · 覆盖 <b class="num">6</b> 城
      </div>
    </div>

    <div class="map-wrap">
      <ChartBox :option="mapOption" />
      <div class="radar-sweep"></div>
    </div>

    <div class="city-strip">
      <div v-for="c in cityCards" :key="c.name" class="city-card" :class="{ dist: c.role.includes('分发') }">
        <div class="cc-top">
          <span class="cc-name">{{ c.name }}</span>
          <span class="cc-tag">{{ c.tag }}</span>
        </div>
        <div class="cc-nums">
          <div class="cc-num"><b class="num">{{ c.monthly }}</b><span>部/月</span></div>
          <div class="cc-num"><b class="num">{{ c.active }}</b><span>在制集</span></div>
          <div class="cc-num"><b class="num">{{ c.teams }}</b><span>团队</span></div>
        </div>
        <div class="cc-bar"><span :style="{ width: c.heat + '%' }"></span></div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.center-map {
  display: flex;
  flex-direction: column;
  min-height: 0;
  min-width: 0;
  gap: 8px;
}

.map-head {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 2px;
}
.map-legend {
  display: flex;
  gap: 14px;
  font-size: 10.5px;
  color: var(--text-low);
}
.lg {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}
.dot {
  width: 7px; height: 7px; border-radius: 50%;
}
.dot.prod { background: #00f0ff; box-shadow: 0 0 6px #00f0ff; }
.dot.dist { background: #ff2d95; box-shadow: 0 0 6px #ff2d95; }
.dash {
  width: 16px; height: 2px;
}
.dash.prod { background: linear-gradient(90deg, #00f0ff, transparent); }
.dash.dist { background: linear-gradient(90deg, #ff2d95, transparent); }
.map-stat {
  font-size: 11px;
  color: var(--text-mid);
  b { color: var(--neon-cyan); font-size: 13px; }
}

.map-wrap {
  position: relative;
  flex: 1;
  min-height: 0;
  background:
    radial-gradient(ellipse at 50% 46%, rgba(0, 120, 255, 0.11), transparent 62%),
    linear-gradient(180deg, rgba(0, 240, 255, 0.035), transparent);
  border: 1px solid rgba(0, 240, 255, 0.11);
  overflow: hidden;
}

/* 扫描光束：圆形遮罩，避免 conic-gradient 露出方形硬边 */
.radar-sweep {
  position: absolute;
  left: 50%;
  top: 46%;
  width: 52%;
  aspect-ratio: 1;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  background: conic-gradient(
    from 0deg,
    rgba(0, 240, 255, 0.22) 0deg,
    rgba(0, 240, 255, 0.06) 22deg,
    transparent 62deg,
    transparent 360deg
  );
  /* 径向淡出 + 圆形裁剪，保证边缘不出现矩形边界 */
  -webkit-mask-image: radial-gradient(circle, #000 32%, rgba(0, 0, 0, 0.35) 62%, transparent 78%);
  mask-image: radial-gradient(circle, #000 32%, rgba(0, 0, 0, 0.35) 62%, transparent 78%);
  animation: spin 9s linear infinite;
  pointer-events: none;
  opacity: 0.75;
}

.nanhai-mask {
  display: none;
}

.city-strip {
  flex-shrink: 0;
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 8px;
}
.city-card {
  min-width: 0;
  padding: 7px 9px;
  background: var(--bg-panel);
  border: 1px solid rgba(0, 240, 255, 0.14);
  border-top: 1px solid rgba(0, 240, 255, 0.4);
  transition: transform var(--dur-fast), box-shadow var(--dur-fast);
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.5);
  }
  &.dist {
    border-top-color: rgba(255, 45, 149, 0.5);
  }
}
.cc-top {
  display: flex;
  align-items: baseline;
  gap: 5px;
  margin-bottom: 5px;
}
.cc-name {
  font-family: var(--font-display);
  font-size: 14px; font-weight: 700;
  color: var(--text-hi);
}
.dist .cc-name { color: #ff8dc4; }
.cc-tag {
  font-size: 9px; color: var(--text-low);
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.cc-nums {
  display: flex;
  gap: 9px;
  margin-bottom: 5px;
}
.cc-num {
  display: flex; align-items: baseline; gap: 2px;
  b {
    font-family: var(--font-display);
    font-size: 15px; font-weight: 700;
    color: var(--neon-cyan);
  }
  .dist & b { color: #ff8dc4; }
  span { font-size: 8.5px; color: var(--text-low); }
}
.cc-bar {
  height: 3px;
  background: rgba(255, 255, 255, 0.07);
  overflow: hidden;
  span {
    display: block; height: 100%;
    background: linear-gradient(90deg, #0891b2, var(--neon-cyan));
    box-shadow: 0 0 6px rgba(0, 240, 255, 0.6);
  }
  .dist & span {
    background: linear-gradient(90deg, #9d174d, var(--neon-magenta));
    box-shadow: 0 0 6px rgba(255, 45, 149, 0.6);
  }
}
</style>
