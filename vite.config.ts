import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'
import fs from 'fs'

const customerId = process.env.CUSTOMER_ID || 'default'
const featuresConfig = JSON.parse(
  fs.readFileSync(path.resolve(__dirname, 'features.config.json'), 'utf-8')
)

const customerFeatures =
  featuresConfig.customers[customerId]?.features ||
  featuresConfig.default

console.log(`\n📦 Building for customer: ${customerId}`)
console.log(`✨ Enabled features: ${customerFeatures.join(', ')}\n`)

export default defineConfig({
  plugins: [vue()],
  define: {
    __ENABLED_FEATURES__: JSON.stringify(customerFeatures),
    __CUSTOMER_ID__: JSON.stringify(customerId),
    // 为每个功能添加条件编译标记
    __FEATURE_ANALYTICS__: customerFeatures.includes('analytics'),
    __FEATURE_CRM__: customerFeatures.includes('crm'),
    __FEATURE_REPORTING__: customerFeatures.includes('reporting')
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src')
    }
  },
  build: {
    outDir: `dist/${customerId}`,
    sourcemap: false,
    emptyOutDir: true,
    minify: true
  }
})
