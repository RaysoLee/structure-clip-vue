<template>
  <div class="dashboard">
    <h2>Dashboard</h2>
    <div class="dashboard-grid">
      <div class="card">
        <h3>Customer Info</h3>
        <p><strong>ID:</strong> {{ customerId }}</p>
        <p><strong>Features:</strong> {{ enabledFeatures.join(', ') }}</p>
      </div>
      <div class="card">
        <h3>Build Info</h3>
        <p><strong>Build Time:</strong> {{ new Date().toLocaleString() }}</p>
        <p><strong>Feature Count:</strong> {{ enabledFeatures.length }}</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ENABLED_FEATURES, CUSTOMER_ID } from '@/context/features'

const enabledFeatures = ENABLED_FEATURES
const customerId = CUSTOMER_ID
</script>

<style scoped>
.dashboard {
  padding: 20px;
}

.dashboard h2 {
  color: #333;
  margin-bottom: 20px;
}

.dashboard-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
}

.card {
  background: white;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.card h3 {
  margin-top: 0;
  color: #667eea;
}

.card p {
  margin: 10px 0;
  color: #666;
}
</style>
