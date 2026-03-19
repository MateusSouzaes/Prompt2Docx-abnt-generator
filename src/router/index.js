import { createRouter, createWebHistory } from 'vue-router'
import AuthLayout from '@/components/layouts/AuthLayout.vue'
import MainLayout from '@/components/layouts/MainLayout.vue'

// Rota raiz como um "grupo" que usa MainLayout para todas as páginas autenticadas
const authenticatedRoutes = [
  {
    path: '/',
    component: MainLayout,
    meta: { requiresAuth: true },
    children: [
      {
        path: '',
        name: 'dashboard',
        component: () => import('@/views/DashboardView.vue'),
      },
      {
        path: 'select-doc-type',
        name: 'selectDocType',
        component: () => import('@/views/SelectDoctypeView.vue'),
      },
      {
        path: 'generate-prompt',
        name: 'generatePrompt',
        component: () => import('@/views/GeneratePromptView.vue'),
      },
      {
        path: 'paste-markdown',
        name: 'pasteMarkdown',
        component: () => import('@/views/PasteMarkdownView.vue'),
      },
    ]
  }
]

// Rotas públicas usando AuthLayout
const publicRoutes = [
  {
    path: '/login',
    name: 'login',
    component: AuthLayout,
    meta: { requiresAuth: false },
    children: [
      {
        path: '',
        component: () => import('@/views/LoginView.vue'),
      }
    ]
  }
]

const routes = [...publicRoutes, ...authenticatedRoutes]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// Guard de autenticação: valida se usuário está autenticado antes de acessar rotas protegidas
router.beforeEach((to, from, next) => {
  const isAuthenticated = !!localStorage.getItem('authToken')
  
  // Se tenta acessar rota que requer autenticação, mas não está autenticado
  if (to.meta.requiresAuth && !isAuthenticated) {
    next({ name: 'login' })
  }
  // Se está autenticado e tenta ir para login, redireciona para dashboard
  else if (to.name === 'login' && isAuthenticated) {
    next({ name: 'dashboard' })
  }
  // Caso contrário, deixa passar
  else {
    next()
  }
})

export default router