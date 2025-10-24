import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '../stores/user'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('../views/Home.vue'),
    meta: { title: 'Accueil - Eduskile' }
  },
  {
    path: '/formations',
    name: 'Formations',
    component: () => import('../views/Formations.vue'),
    meta: { title: 'Formations - Eduskile' }
  },
  {
    path: '/langues',
    name: 'Langues',
    component: () => import('../views/LanguageLearning.vue'),
    meta: { title: 'Apprentissage de Langues - Eduskile' }
  },
  {
    path: '/enfants',
    name: 'Enfants',
    component: () => import('../views/Enfants.vue'),
    meta: { title: 'Espace Enfants - Eduskile' }
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/Login.vue'),
    meta: { requiresGuest: true, title: 'Connexion - Eduskile' }
  },
  {
    path: '/register',
    name: 'Register',
    component: () => import('../views/Register.vue'),
    meta: { requiresGuest: true, title: 'Inscription - Eduskile' }
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: () => import('../views/Dashboard.vue'),
    meta: { requiresAuth: true, title: 'Tableau de bord - Eduskile' }
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('../views/Home.vue'),
    meta: { title: 'Page non trouvée - Eduskile' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  }
})

// Guard de navigation
router.beforeEach((to, from, next) => {
  const userStore = useUserStore()
  
  // Mettre à jour le titre de la page
  document.title = to.meta.title || 'Eduskile - Plateforme Éducative'
  
  // Vérifier l'authentification
  if (to.meta.requiresAuth && !userStore.isAuthenticated) {
    next('/login')
  } else if (to.meta.requiresGuest && userStore.isAuthenticated) {
    next('/dashboard')
  } else {
    next()
  }
})

export default router

