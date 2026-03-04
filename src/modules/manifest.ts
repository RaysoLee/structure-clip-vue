import type { RouteRecordRaw } from 'vue-router'

export interface ModuleConfig {
  path: string
  name: string
  component: () => Promise<any>
}

// 使用条件编译，只在编译时包含启用的模块
const moduleManifest: Record<string, ModuleConfig> = {}

if (__FEATURE_ANALYTICS__) {
  moduleManifest.analytics = {
    path: '/analytics',
    name: 'Analytics',
    component: () => import('@/modules/analytics/views/Index.vue')
  }
}

if (__FEATURE_CRM__) {
  moduleManifest.crm = {
    path: '/crm',
    name: 'CRM',
    component: () => import('@/modules/crm/views/Index.vue')
  }
}

if (__FEATURE_REPORTING__) {
  moduleManifest.reporting = {
    path: '/reporting',
    name: 'Reporting',
    component: () => import('@/modules/reporting/views/Index.vue')
  }
}

export { moduleManifest }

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
