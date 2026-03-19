<script setup>
// MainLayout é o container para páginas autenticadas (Dashboard, Wizard, etc)
// Ele SIM tem header, navegação lateral e footer.
// Este é o "layout principal" da aplicação.

import { RouterView } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'
import { ref } from 'vue'

const authStore = useAuthStore()

// Controlar sidebar em mobile (fechar ao clicar fora)
const sidebarOpen = ref(false)

const handleLogout = () => {
  authStore.clearAuth()
  // O router guard redireciona automaticamente para login
}
</script>

<template>
  <div class="flex h-screen bg-surface-bg">
    <!-- 
      SIDEBAR / NAVEGAÇÃO LATERAL
      - width-64: sidebar com 256px
      - hidden lg:flex: escondida em mobile, visível em desktop
    -->
    <aside class="w-64 bg-brand-primary text-surface-white hidden lg:flex flex-col shadow-card">
      <!-- Logo / Branding -->
      <div class="p-6 border-b border-brand-secondary/20">
        <h1 class="text-2xl font-bold text-brand-action">Prompt2Docx</h1>
        <p class="text-xs text-white/60 mt-1">ABNT Generator</p>
      </div>

      <!-- Menu de Navegação -->
      <nav class="flex-1 p-6 space-y-4">
        <RouterLink 
          to="/" 
          class="block px-4 py-3 rounded-lg text-white hover:bg-brand-secondary transition-colors"
        >
          📊 Dashboard
        </RouterLink>

        <RouterLink 
          to="/select-doc-type" 
          class="block px-4 py-3 rounded-lg text-white hover:bg-brand-secondary transition-colors"
        >
          ✨ Novo Documento
        </RouterLink>
      </nav>

      <!-- Logout no Rodapé do Sidebar -->
      <div class="p-6 border-t border-brand-secondary/20">
        <button 
          @click="handleLogout"
          class="w-full px-4 py-2 bg-state-error text-white rounded-lg hover:bg-red-600 transition-colors font-medium"
        >
          Sair
        </button>
      </div>
    </aside>

    <!-- 
      ÁREA PRINCIPAL (Header + Conteúdo)
      - flex-1: ocupa espaço restante
      - flex flex-col: organiza header e RouterView em coluna
    -->
    <div class="flex-1 flex flex-col">
      <!-- 
        HEADER / BARRA SUPERIOR
        - Visível em todos os tamanhos
        - Contém menu em mobile (hamburger) e informações do usuário
      -->
      <header class="bg-surface-white border-b border-surface-border shadow-premium px-6 py-4 flex items-center justify-between">
        <!-- Hamburger para mobile (será implementado depois) -->
        <div class="lg:hidden">
          <button @click="sidebarOpen = !sidebarOpen" class="text-brand-primary text-xl">
            ☰
          </button>
        </div>

        <!-- Logo em mobile -->
        <h1 class="lg:hidden text-lg font-bold text-brand-primary">Prompt2Docx</h1>

        <!-- Informações do usuário no header -->
        <div class="ml-auto text-right">
          <p class="text-sm text-brand-primary font-medium">{{ authStore.user?.name || 'Usuário' }}</p>
          <p class="text-xs text-text-muted">{{ authStore.user?.email || 'email@example.com' }}</p>
        </div>
      </header>

      <!-- 
        CONTEÚDO PRINCIPAL
        - overflow-auto: permite scroll se conteúdo for maior que tela
        - flex-1: ocupa espaço restante
      -->
      <main class="flex-1 overflow-auto">
        <RouterView />
      </main>
    </div>
  </div>
</template>

<style scoped>
/* Estilos específicos do MainLayout */
</style>