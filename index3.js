import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '../stores/user'

const routes = [
  { path: '/', name: 'Home', component: () => import('../views/Home.vue') },
  { path: '/formations', name: 'Formations', component: () => import('../views/Formations.vue') },
  { path: '/formations/:id', name: 'FormationDetails', component: () => import('../views/FormationDetails.vue') },
  { path: '/langues', name: 'Langues', component: () => import('../views/LanguageLearning.vue') },
  { path: '/login', name: 'Login', component: () => import('../views/Login.vue'), meta: { requiresGuest: true } },
  { path: '/register', name: 'Register', component: () => import('../views/Register.vue'), meta: { requiresGuest: true } },
  { path: '/dashboard', name: 'Dashboard', component: () => import('../views/Dashboard.vue'), meta: { requiresAuth: true } }
]

const router = createRouter({ history: createWebHistory(), routes })

router.beforeEach((to, from, next) => {
  const userStore = useUserStore()
  if (to.meta.requiresAuth && !userStore.isAuthenticated) next('/login')
  else if (to.meta.requiresGuest && userStore.isAuthenticated) next('/dashboard')
  else next()
})

export default router
