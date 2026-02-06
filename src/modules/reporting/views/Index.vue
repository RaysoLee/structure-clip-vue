<template>
  <div class="module-container">
    <h2>📈 Reporting Module</h2>
    <div class="info">
      <p><strong>Customer ID:</strong> {{ customerId }}</p>
      <p><strong>Feature:</strong> Reporting</p>
      <p><strong>Status:</strong> ✅ Enabled</p>
    </div>
    <div class="content">
      <p>This is the Reporting dashboard. Generate and export reports here.</p>
      <div class="reports">
        <div class="report-card">
          <h3>Monthly Report</h3>
          <p>Generated: Jan 2024</p>
        </div>
        <div class="report-card">
          <h3>Quarterly Report</h3>
          <p>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023>Generated: Q4 2023</p>
        </div>
        <div class="report-card">
          <h3>Annual Report</h3>
          <p>Generated: 2023</p>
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
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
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

.reports {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 15px;
  margin-top: 15px;
}

.report-card {
  background: rgba(255, 255, 255, 0.1);
  padding: 15px;
  border-radius: 4px;
  text-align: center;
}

.report-card h3 {
  margin: 0 0 8px 0;
}

.report-card p {
  margin: 0;
  font-size: 12px;
}
</style>
