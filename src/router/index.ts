import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import { ENABLED_FEATURES } from '@/context/features'
import { getModuleRoutes } from '@/modules/manifest'

const baseRoutes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Home',
    component: () => import('@/views/Home.vue')
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: () => import('@/views/Dashboard.vue')
  }
]

const moduleRoutes = getModuleRoutes(ENABLED_FEATURES)

const routes: RouteRecordRaw[] = [
  ...baseRoutes,
  ...moduleRoutes,
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/views/NotFound.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
