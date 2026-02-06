<template>
  <div class="home">
    <h2>Welcome to Feature Modular App</h2>
    <p>This application demonstrates feature-based modular architecture with build-time tree-shaking.</p>
    <div class="features-info">
      <h3>Your Enabled Features:</h3>
      <ul>
        <li v-for="feature in enabledFeatures" :key="feature">
          ✅ {{ feature.charAt(0).toUpperCase() + feature.slice(1) }}
        </li>
      </ul>
    </div>
    <div class="info-box">
      <h3>How it works:</h3>
      <p>
        This app uses Manifest-based configuration to load only the features you've purchased.
        Unused code is completely removed during the build process (tree-shaking).
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ENABLED_FEATURES } from '@/context/features'

const enabledFeatures = ENABLED_FEATURES
</script>

<style scoped>
.home {
  padding: 40px 20px;
  text-align: center;
}

.home h2 {
  color: #333;
  margin-bottom: 20px;
}

.features-info {
  background: #f0f4ff;
  padding: 20px;
  border-radius: 8px;
  margin: 30px 0;
  text-align: left;
  display: inline-block;
}

.features-info ul {
  list-style: none;
  padding: 0;
  margin: 10px 0 0 0;
}

.features-info li {
  padding: 8px 0;
  font-size: 16px;
}

.info-box {
  background: #fff3cd;
  padding: 20px;
  border-radius: 8px;
  margin-top: 20px;
  text-align: left;
  display: inline-block;
}
</style>
