<template>
  <div class="module-container">
    <h2>📊 Analytics Module</h2>
    <div class="info">
      <p><strong>Customer ID:</strong> {{ customerId }}</p>
      <p><strong>Feature:</strong> Analytics</p>
      <p><strong>Status:</strong> ✅ Enabled</p>
    </div>
    <div class="content">
      <p>This is the Analytics dashboard. You can view analytics data here.</p>
      <div class="stats">
        <div class="stat-card">
          <h3>Page Views</h3>
          <p class="number">12,345</p>
        </div>
        <div class="stat-card">
          <h3>Users</h3>
          <p class="number">2,456</p>
        </div>
        <div class="stat-card">
          <h3>Conversion Rate</h3>
          <p class="number">3.2%</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { CUSTOMER_ID } from '@/context/features'

const customerId = CUSTOMER_ID
</script>

<style scoped>
.module-container {
  padding: 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 8px;
  color: white;
}

.info {
  margin: 15px 0;
  padding: 10px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 4px;
}

.content {
  margin-top: 20px;
}

.stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 15px;
  margin-top: 15px;
}

.stat-card {
  background: rgba(255, 255, 255, 0.1);
  padding: 15px;
  border-radius: 4px;
  text-align: center;
}

.number {
  font-size: 24px;
  font-weight: bold;
  margin: 10px 0 0 0;
}
</style>
