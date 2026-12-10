<script setup>
import { onMounted, onBeforeUnmount, ref, watch } from 'vue';

const props = defineProps({
  value: { type: Number, required: true },
  decimals: { type: Number, default: 0 },
  duration: { type: Number, default: 1100 },
  suffix: { type: String, default: '' }
});

const display = ref(0);
let raf = null;

const reduceMotion =
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const easeOut = (t) => 1 - Math.pow(1 - t, 3);

function animate(from, to) {
  if (raf) cancelAnimationFrame(raf);
  if (reduceMotion) {
    display.value = to;
    return;
  }
  const start = performance.now();
  const step = (now) => {
    const p = Math.min((now - start) / props.duration, 1);
    display.value = from + (to - from) * easeOut(p);
    if (p < 1) raf = requestAnimationFrame(step);
  };
  raf = requestAnimationFrame(step);
}

onMounted(() => animate(0, props.value));

watch(
  () => props.value,
  (to, from) => animate(typeof from === 'number' ? from : 0, to)
);

onBeforeUnmount(() => {
  if (raf) cancelAnimationFrame(raf);
});
</script>

<template>
  <span class="count-up num">{{ display.toFixed(decimals) }}{{ suffix }}</span>
</template>

<style scoped>
.count-up {
  font-variant-numeric: tabular-nums;
}
</style>
