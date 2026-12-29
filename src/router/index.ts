import { createRouter, createWebHistory } from 'vue-router'
import store from '@/store'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: () => import('@/views/HomeView.vue') },
    { path: '/news', name: 'news', component: () => import('@/views/NewsListView.vue') },
    { path: '/category/:category', name: 'category', component: () => import('@/views/NewsListView.vue') },
    { path: '/news/:id', name: 'detail', component: () => import('@/views/NewsDetailView.vue') },
    { path: '/login', name: 'login', component: () => import('@/views/LoginView.vue') },
    {
      path: '/profile',
      name: 'profile',
      component: () => import('@/views/ProfileView.vue'),
      meta: { requiresAuth: true },
    },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior: () => ({ top: 0 }),
})

router.beforeEach((to) => {
  if (to.meta.requiresAuth && !store.getters['user/isLoggedIn']) {
    return { name: 'login', query: { redirect: to.fullPath } }
  }
})

export default router
