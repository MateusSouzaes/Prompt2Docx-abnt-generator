<script setup>
// Componente ConfirmDialog - Diálogo modal de confirmação
// Oferece confirmações bloqueantes com overlay

import { useConfirmDialog } from '@/composables/useConfirmDialog'

const { isOpen, title, message, handleConfirm, handleCancel } = useConfirmDialog()

/**
 * Manipula pressão de Enter para confirmar
 */
const handleKeyDown = (e) => {
  if (e.key === 'Enter') {
    handleConfirm()
  }
  if (e.key === 'Escape') {
    handleCancel()
  }
}
</script>

<template>
  <!-- Modal com Backdrop -->
  <transition name="modal">
    <div v-if="isOpen" class="fixed inset-0 z-40 flex items-center justify-center">
      <!-- Backdrop -->
      <div
        @click="handleCancel"
        class="absolute inset-0 bg-black/50 backdrop-blur-sm"
        aria-hidden="true"
      ></div>

      <!-- Dialog -->
      <div
        @keydown="handleKeyDown"
        class="relative bg-surface-white rounded-xl shadow-lg max-w-sm mx-4 z-50 animate-slideInUp"
        role="alertdialog"
        :aria-labelledby="title"
      >
        <!-- Header -->
        <div class="bg-gradient-to-r from-brand-primary to-brand-secondary p-6 rounded-t-xl">
          <h2 id="dialog-title" class="text-xl font-bold text-white">
            {{ title }}
          </h2>
        </div>

        <!-- Conteúdo -->
        <div class="p-6">
          <p class="text-text-muted text-center">
            {{ message }}
          </p>
        </div>

        <!-- Rodapé com Botões -->
        <div class="flex gap-3 p-6 bg-surface-bg rounded-b-xl border-t border-surface-border">
          <button
            @click="handleCancel"
            class="flex-1 px-4 py-3 border-2 border-text-muted text-text-muted hover:border-brand-primary hover:text-brand-primary font-semibold rounded-lg transition-all duration-200"
          >
            Cancelar
          </button>

          <button
            @click="handleConfirm"
            class="flex-1 px-4 py-3 bg-brand-action hover:bg-blue-600 text-white font-semibold rounded-lg transition-all duration-200 focus:ring-2 focus:ring-blue-600/50"
            autofocus
          >
            Confirmar
          </button>
        </div>
      </div>
    </div>
  </transition>
</template>

<style scoped>
/* Transições do Modal */
.modal-enter-active {
  animation: modalEnter 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.modal-leave-active {
  animation: modalLeave 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

@keyframes modalEnter {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes modalLeave {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}
</style>
