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
