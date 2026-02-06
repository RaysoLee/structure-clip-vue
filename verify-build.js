import fs from 'fs'
import path from 'path'
import crypto from 'crypto'
import { execSync } from 'child_process'

const CUSTOMERS = ['default', 'customer_001', 'customer_002', 'customer_003']
const DIST_DIR = 'dist'

function getFileHash(filePath) {
  const content = fs.readFileSync(filePath)
  return crypto.createHash('sha256').update(content).digest('hex')
}

function getDirectoryHash(dirPath) {
  const files = fs.readdirSync(dirPath, { recursive: true })
    .filter(f => !fs.statSync(path.join(dirPath, f)).isDirectory())
    .sort()

  const hashes = files.map(f => {
    const fullPath = path.join(dirPath, f)
    return getFileHash(fullPath)
  })

  return crypto.createHash('sha256')
    .update(hashes.join(''))
    .digest('hex')
}

function buildCustomer(customerId) {
  console.log(`\n🔨 Building for ${customerId}...`)
  let cmd
  if (customerId === 'default') {
    cmd = 'npm run build'
  } else {
    const num = customerId.split('_')[1].replace(/^0+/, '')
    cmd = `npm run build:customer${num}`
  }

  try {
    execSync(cmd, { stdio: 'inherit' })
    console.log(`✅ Build completed for ${customerId}`)
  } catch (error) {
    console.error(`❌ Build failed for ${customerId}`)
    throw error
  }
}

function verifyBuilds() {
  console.log('🚀 Starting build verification...\n')

  const results = {}

  // Build all customers
  for (const customer of CUSTOMERS) {
    buildCustomer(customer)
    const distPath = path.join(DIST_DIR, customer)
    results[customer] = {
      hash: getDirectoryHash(distPath),
      path: distPath
    }
  }

  // Compare hashes
  console.log('\n📊 Build Verification Results:')
  console.log('=' .repeat(60))

  for (const customer of CUSTOMERS) {
    console.log(`${customer}: ${results[customer].hash.substring(0, 16)}...`)
  }

  console.log('=' .repeat(60))

  // Check if all are different
  const hashes = Object.values(results).map(r => r.hash)
  const uniqueHashes = new Set(hashes)

  if (uniqueHashes.size === CUSTOMERS.length) {
    console.log(`\n✅ SUCCESS: All ${CUSTOMERS.length} builds are different!`)
    console.log('✨ Build-time tree-shaking is working correctly.\n')
  } else {
    console.log(`\n❌ FAILURE: Only ${uniqueHashes.size} unique builds found (expected ${CUSTOMERS.length})`)
    console.log('⚠️  Some builds are identical - tree-shaking may not be working.\n')

    // Show which ones are the same
    for (let i = 0; i < CUSTOMERS.length; i++) {
      for (let j = i + 1; j < CUSTOMERS.length; j++) {
        if (results[CUSTOMERS[i]].hash === results[CUSTOMERS[j]].hash) {
          console.log(`  - ${CUSTOMERS[i]} and ${CUSTOMERS[j]} are identical`)
        }
      }
    }
  }

  // Show file count and size comparison
  console.log('\n📁 File Count & Size Comparison:')
  for (const customer of CUSTOMERS) {
    const distPath = path.join(DIST_DIR, customer)
    const files = fs.readdirSync(distPath, { recursive: true })
      .filter(f => !fs.statSync(path.join(distPath, f)).isDirectory())
    const totalSize = files.reduce((sum, f) => {
      return sum + fs.statSync(path.join(distPath, f)).size
    }, 0)
    console.log(`  ${customer}: ${files.length} files, ${(totalSize / 1024).toFixed(2)} KB`)
  }

  // Show JS bundle sizes
  console.log('\n📦 JS Bundle Sizes:')
  for (const customer of CUSTOMERS) {
    const distPath = path.join(DIST_DIR, customer)
    const jsFiles = fs.readdirSync(distPath, { recursive: true })
      .filter(f => f.endsWith('.js') && !fs.statSync(path.join(distPath, f)).isDirectory())
    const jsSize = jsFiles.reduce((sum, f) => {
      return sum + fs.statSync(path.join(distPath, f)).size
    }, 0)
    console.log(`  ${customer}: ${(jsSize / 1024).toFixed(2)} KB`)
  }
}

verifyBuilds()
