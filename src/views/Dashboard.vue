<script setup>
import Header from '../components/layout/Header.vue';
import TopCards from '../components/layout/TopCards.vue';
import LeftPanel from '../components/layout/LeftPanel.vue';
import CenterMap from '../components/layout/CenterMap.vue';
import RightPanel from '../components/layout/RightPanel.vue';
import BottomPanel from '../components/layout/BottomPanel.vue';
</script>

<template>
  <div class="dashboard-container">
    <Header />
    <div class="main-content">
      <TopCards />
      <div class="middle-content">
        <LeftPanel />
        <CenterMap />
        <RightPanel />
      </div>
      <BottomPanel />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.dashboard-container {
  width: 100vw;
  height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: #061026;
  background-image: 
    linear-gradient(rgba(17, 50, 100, 0.3) 1px, transparent 1px),
    linear-gradient(90deg, rgba(17, 50, 100, 0.3) 1px, transparent 1px);
  background-size: 50px 50px;
  overflow: hidden;

  .main-content {
    flex: 1;
    min-height: 0;
    display: flex;
    flex-direction: column;
    padding: 0;
    gap: 0;
  }

  .middle-content {
    flex: 1;
    min-height: 0;
    display: flex;
    padding: 0;
    overflow: hidden;
    gap: 0;
  }
}
</style>
