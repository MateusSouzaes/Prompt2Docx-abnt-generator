<script setup>
// Componente Toast - Sistema de notificações globais
// Renderiza toasts em fila no canto superior direito

import { computed } from 'vue'
import { useToast } from '@/composables/useToast'

const { toasts, removeToast } = useToast()

/**
 * Mapeia tipo de toast para cores e ícones
 */
const getToastStyles = (type) => {
  const styles = {
    success: {
      icon: '✅',
      bgColor: 'bg-state-success',
      textColor: 'text-white',
      borderColor: 'border-state-success'
    },
    error: {
      icon: '❌',
      bgColor: 'bg-red-600',
      textColor: 'text-white',
      borderColor: 'border-red-600'
    },
    info: {
      icon: 'ℹ️',
      bgColor: 'bg-brand-action',
      textColor: 'text-white',
      borderColor: 'border-brand-action'
    },
    warning: {
      icon: '⚠️',
      bgColor: 'bg-orange-500',
      textColor: 'text-white',
      borderColor: 'border-orange-500'
    }
  }
  return styles[type] || styles.info
}
</script>

<template>
  <!-- Container de Toasts -->
  <div class="fixed top-6 right-6 z-50 pointer-events-none space-y-3 max-w-sm">
    <transition-group name="toast">
      <div
        v-for="toast in toasts"
        :key="toast.id"
        :class="[
          'pointer-events-auto animate-slideInUp pointer-events-auto',
          getToastStyles(toast.type).bgColor,
          getToastStyles(toast.type).textColor,
          'rounded-lg shadow-lg p-4 border-l-4',
          getToastStyles(toast.type).borderColor,
          toast.isClosing ? 'animate-fadeOut' : 'animate-fadeIn'
        ]"
      >
        <!-- Conteúdo do Toast -->
        <div class="flex items-start gap-3">
          <!-- Ícone -->
          <span class="text-xl flex-shrink-0 mt-0.5">
            {{ getToastStyles(toast.type).icon }}
          </span>

          <!-- Mensagem -->
          <div class="flex-1 min-w-0">
            <p class="text-sm font-medium leading-relaxed">
              {{ toast.message }}
            </p>
          </div>

          <!-- Botão Fechar -->
          <button
            @click="removeToast(toast.id)"
            class="flex-shrink-0 ml-2 opacity-70 hover:opacity-100 transition-opacity"
            aria-label="Fechar notificação"
          >
            ✕
          </button>
        </div>

        <!-- Barra de Progresso -->
        <div
          class="absolute bottom-0 left-0 h-1 bg-white/30 animate-shrinkWidth origin-left"
          :style="{ animation: 'shrinkWidth 3s linear forwards' }"
        ></div>
      </div>
    </transition-group>
  </div>
</template>

<style scoped>
/* Transições de Toast */
.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.toast-enter-from {
  opacity: 0;
  transform: translateX(30px);
}

.toast-leave-to {
  opacity: 0;
  transform: translateX(30px);
}

/* Animação de encolhimento da barra */
@keyframes shrinkWidth {
  from {
    width: 100%;
  }
  to {
    width: 0%;
  }
}
</style>
