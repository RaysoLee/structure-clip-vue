import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/analytics',
    name: 'Analytics',
    component: () => import('./views/Index.vue'),
    meta: { feature: 'analytics' }
  }
]

export default routes
