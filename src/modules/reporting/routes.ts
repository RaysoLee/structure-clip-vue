import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/reporting',
    name: 'Reporting',
    component: () => import('./views/Index.vue'),
    meta: { feature: 'reporting' }
  }
]

export default routes
