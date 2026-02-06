# 树摇动修复方案

## 问题
所有客户版本的包大小相同，说明模块没有被正确地树摇动。

## 根本原因
1. `src/modules/manifest.ts` 中所有模块都被静态导入
2. Vite 无法在编译时确定哪些模块应该被移除
3. 需要使用条件导入或动态导入来实现真正的树摇动

## 解决方案

### 方案1：使用条件导入（推荐）
修改 `src/modules/manifest.ts`，根据 `__ENABLED_FEATURES__` 动态构建模块列表：

```typescript
import type { RouteRecordRaw } from 'vue-router'
import { ENABLED_FEATURES } from '@/context/features'

export interface ModuleConfig {
  path: string
  name: string
  component: () => Promise<any>
}

const allModules: Record<string, ModuleConfig> = {
  analytics: {
    path: '/analytics',
    name: 'Analytics',
    component: () => import('@/modules/analytics/views/Index.vue')
  },
  crm: {
    path: '/crm',
    name: 'CRM',
    component: () => import('@/modules/crm/views/Index.vue')
  },
  reporting: {
    path: '/reporting',
    name: 'Reporting',
    component: () => import('@/modules/reporting/views/Index.vue')
  }
}

export const moduleManifest: Record<string, ModuleConfig> = {}

// 只包含启用的模块
for (const feature of ENABLED_FEATURES) {
  if (allModules[feature]) {
    moduleManifest[feature] = allModules[feature]
  }
}

export function getModuleRoutes(enabledFeatures: string[]): RouteRecordRaw[] {
  return enabledFeatures
    .map(feature => moduleManifest[feature])
    .filter((config): config is ModuleConfig => Boolean(config))
    .map(config => ({
      path: config.path,
      name: config.name,
      component: config.component,
      meta: { feature: config.name }
    }))
}
```

### 方案2：使用 Vite 的 define 和条件编译
在 `vite.config.ts` 中添加条件编译标记，然后在代码中使用 `if (__FEATURE_ENABLED__)` 来让 Vite 的 tree-shake 识别。

## 验证步骤
1. 修改 `src/modules/manifest.ts`
2. 运行 `node verify-build.js`
3. 检查 JS 文件大小是否有差异
