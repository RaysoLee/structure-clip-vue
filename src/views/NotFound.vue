<template>
  <div class="not-found">
    <h2>404 - Page Not Found</h2>
    <p>The page you're looking for doesn't exist.</p>
    <router-link to="/">Go back to home</router-link>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped>
.not-found {
  padding: 40px 20px;
  text-align: center;
}

.not-found h2 {
  color: #e74c3c;
  margin-bottom: 20px;
}

.not-found a {
  display: inline-block;
  margin-top: 20px;
  padding: 10px 20px;
  background: #667eea;
  color: white;
  text-decoration: none;
  border-radius: 4px;
  transition: background 0.3s;
}

.not-found a:hover {
  background: #5568d3;
}
</style>
