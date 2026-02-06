<template>
  <div id="app">
    <header class="header">
      <div class="container">
        <h1>🚀 Feature Modular App</h1>
        <nav class="nav">
          <router-link to="/">Home</router-link>
          <router-link to="/dashboard">Dashboard</router-link>
          <router-link
            v-for="feature in enabledFeatures"
            :key="feature"
            :to="`/${feature}`"
          >
            {{ feature.charAt(0).toUpperCase() + feature.slice(1) }}
          </router-link>
        </nav>
      </div>
    </header>

    <main class="container">
      <router-view />
    </main>

    <footer class="footer">
      <p>Customer: {{ customerId }} | Features: {{ enabledFeatures.join(', ') }}</p>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ENABLED_FEATURES, CUSTOMER_ID } from '@/context/features'

const enabledFeatures = ENABLED_FEATURES
const customerId = CUSTOMER_ID
</script>

<style scoped>
#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.header {
  background: #333;
  color: white;
  padding: 20px 0;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.header h1 {
  margin: 0 0 15px 0;
  font-size: 24px;
}

.nav {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
}

.nav a {
  color: white;
  text-decoration: none;
  padding: 8px 12px;
  border-radius: 4px;
  transition: background 0.3s;
}

.nav a:hover,
.nav a.router-link-active {
  background: #667eea;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  width: 100%;
}

main {
  flex: 1;
}

.footer {
  background: #f5f5f5;
  padding: 20px;
  text-align: center;
  border-top: 1px solid #ddd;
  margin-top: 40px;
}

.footer p {
  margin: 0;
  color: #666;
}
</style>
