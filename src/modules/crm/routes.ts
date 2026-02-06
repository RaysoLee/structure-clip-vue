import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/crm',
    name: 'CRM',
    component: () => import('./views/Index.vue'),
    meta: { feature: 'crm' }
  }
]

export default routes
