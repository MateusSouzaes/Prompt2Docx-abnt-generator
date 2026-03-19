<script setup>
// Página de Login com Composition API
// Usa o composable useAuth para lógica

import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '@/composables/useAuth'
import { useToast } from '@/composables/useToast'

// Roteador para redirecionar após login
const router = useRouter()

// Composables
const { login, isLoading, errors, successMessage } = useAuth()
const { success: showSuccess, error: showError } = useToast()

// Estados do formulário
const email = ref('')
const password = ref('')
const showPassword = ref(false)

/**
 * Função chamada ao submeter o formulário
 */
const handleSubmit = async () => {
  // Tentar fazer login
  const success = await login(email.value, password.value)

  // Se login bem sucedido, redirecionar para dashboard
  if (success) {
    showSuccess('✅ Bem-vindo! Redirecionando...')
    setTimeout(() => {
      router.push({ name: 'dashboard' })
    }, 1000)
  } else if (errors.general) {
    showError(errors.general)
  }
}

/**
 * Função para alternar visibilidade de senha
 */
const togglePasswordVisibility = () => {
  showPassword.value = !showPassword.value
}
</script>

<template>
  <!-- Container centralizado (AuthLayout já centraliza, mas reforçamos) -->
  <div class="w-full max-w-md">
    <!-- Carta com formulário -->
    <div class="bg-surface-white rounded-xl shadow-card p-8">
      <!-- Cabeçalho do Login -->
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-brand-primary">
          Prompt2Docx
        </h1>
        <p class="text-sm text-text-muted mt-2">
          Faça login para começar a transformar seus documentos
        </p>
      </div>

      <!-- Formulário -->
      <form @submit.prevent="handleSubmit" class="space-y-5">
        <!-- Campo de Email -->
        <div>
          <label for="email" class="block text-sm font-medium text-brand-primary mb-2">
            Email
          </label>
          <input
            id="email"
            v-model="email"
            type="email"
            placeholder="seu@email.com"
            class="w-full px-4 py-3 border border-surface-border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-action transition-all"
            :class="{ 'border-state-error': errors.email }"
            :disabled="isLoading"
          />
          <!-- Mensagem de erro do email -->
          <p v-if="errors.email" class="text-red-600 text-xs mt-1 font-semibold animate-fadeIn">
            ❌ {{ errors.email }}
          </p>
        </div>

        <!-- Campo de Senha -->
        <div>
          <label for="password" class="block text-sm font-medium text-brand-primary mb-2">
            Senha
          </label>
          <div class="relative">
            <input
              id="password"
              v-model="password"
              :type="showPassword ? 'text' : 'password'"
              placeholder="••••••••"
              class="w-full px-4 py-3 border border-surface-border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-action transition-all"
              :class="{ 'border-state-error': errors.password }"
              :disabled="isLoading"
            />
            <!-- Botão para mostrar/ocultar senha -->
            <button
              type="button"
              @click="togglePasswordVisibility"
              class="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-brand-primary transition-colors"
              :disabled="isLoading"
            >
              {{ showPassword ? '👁️' : '👁️‍🗨️' }}
            </button>
          </div>
          <!-- Mensagem de erro da senha -->
          <p v-if="errors.password" class="text-red-600 text-xs mt-1 font-semibold animate-fadeIn">
            ❌ {{ errors.password }}
          </p>
        </div>

        <!-- Mensagem de erro geral -->
        <div v-if="errors.general" class="bg-red-50 border border-red-600 rounded-lg p-3 animate-fadeIn">
          <p class="text-sm text-red-600 font-semibold">
            ❌ {{ errors.general }}
          </p>
        </div>

        <!-- Mensagem de sucesso -->
        <div v-if="successMessage" class="bg-state-success/10 border border-state-success rounded-lg p-3 animate-fadeIn">
          <p class="text-sm text-state-success">
            ✅ {{ successMessage }}
          </p>
        </div>

        <!-- Botão de Login -->
        <button
          type="submit"
          :disabled="isLoading"
          class="w-full py-3 bg-brand-action hover:bg-blue-600 disabled:bg-text-muted text-white font-medium rounded-lg transition-colors flex items-center justify-center gap-2"
        >
          <!-- Spinner durante carregamento -->
          <span v-if="isLoading" class="animate-spin-fast">⌛</span>
          {{ isLoading ? 'Entrando...' : 'Entrar' }}
        </button>
      </form>

      <!-- Footer com informação adicional -->
      <div class="mt-6 pt-6 border-t border-surface-border text-center">
        <p class="text-xs text-text-muted">
          Demo: Use qualquer email/senha (min. 3 caracteres)
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Animações para o formulário */
@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.login-card {
  animation: slideIn 0.3s ease-out;
}
</style>