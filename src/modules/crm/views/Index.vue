<template>
  <div class="module-container">
    <h2>👥 CRM Module</h2>
    <div class="info">
      <p><strong>Customer ID:</strong> {{ customerId }}</p>
      <p><strong>Feature:</strong> CRM</p>
      <p><strong>Status:</strong> ✅ Enabled</p>
    </div>
    <div class="content">
      <p>This is the CRM dashboard. Manage your customer relationships here.</p>
      <div class="contacts">
        <div class="contact-card">
          <h3>John Doe</h3>
          <p>john@example.com</p>
        </div>
        <div class="contact-card">
          <h3>Jane Smith</h3>
          <p>jane@example.com</p>
        </div>
        <div class="contact-card">
          <h3>Bob Johnson</h3>
          <p>bob@example.com</p>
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
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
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

.contacts {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 15px;
  margin-top: 15px;
}

.contact-card {
  background: rgba(255, 255, 255, 0.1);
  padding: 15px;
  border-radius: 4px;
}

.contact-card h3 {
  margin: 0 0 8px 0;
}

.contact-card p {
  margin: 0;
  font-size: 12px;
}
</style>
