<script setup>
import { onMounted, onBeforeUnmount, ref, shallowRef, watch } from 'vue';
import * as echarts from 'echarts';

const props = defineProps({
  option: { type: Object, required: true },
  notMerge: { type: Boolean, default: false }
});

const el = ref(null);
const chart = shallowRef(null);
let ro = null;

const render = () => {
  if (!chart.value) return;
  chart.value.setOption(props.option, props.notMerge);
};

onMounted(() => {
  chart.value = echarts.init(el.value, null, { renderer: 'canvas' });
  render();
  if (typeof ResizeObserver !== 'undefined') {
    ro = new ResizeObserver(() => chart.value && chart.value.resize());
    ro.observe(el.value);
  } else {
    window.addEventListener('resize', handleResize);
  }
  // 面板首帧可能还没拿到最终高度，补一次 resize，避免图表空白
  requestAnimationFrame(() => chart.value && chart.value.resize());
});

function handleResize() {
  if (chart.value) chart.value.resize();
}

watch(() => props.option, render, { deep: true });

onBeforeUnmount(() => {
  if (ro) ro.disconnect();
  window.removeEventListener('resize', handleResize);
  if (chart.value) chart.value.dispose();
});
</script>

<template>
  <div ref="el" class="chart-box"></div>
</template>

<style scoped>
.chart-box {
  width: 100%;
  height: 100%;
}
</style>
