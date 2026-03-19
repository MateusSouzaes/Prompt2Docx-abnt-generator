// Sistema de notificações Toast (toasts globais)
// Oferece notificações não-intrusivas no canto da tela

import { ref } from 'vue'

// Store global de toasts
const toasts = ref([])
let toastId = 0

export const useToast = () => {
  /**
   * Exibe um toast de sucesso
   * @param {string} message - Mensagem a exibir
   * @param {number} duration - Duração em ms (padrão 3000)
   */
  const success = (message, duration = 3000) => {
    addToast('success', message, duration)
  }

  /**
   * Exibe um toast de erro
   * @param {string} message - Mensagem a exibir
   * @param {number} duration - Duração em ms (padrão 4000)
   */
  const error = (message, duration = 4000) => {
    addToast('error', message, duration)
  }

  /**
   * Exibe um toast informativo
   * @param {string} message - Mensagem a exibir
   * @param {number} duration - Duração em ms (padrão 3000)
   */
  const info = (message, duration = 3000) => {
    addToast('info', message, duration)
  }

  /**
   * Exibe um toast de aviso
   * @param {string} message - Mensagem a exibir
   * @param {number} duration - Duração em ms (padrão 3500)
   */
  const warning = (message, duration = 3500) => {
    addToast('warning', message, duration)
  }

  /**
   * Adiciona um toast à fila
   * @private
   */
  const addToast = (type, message, duration) => {
    const id = toastId++
    const toast = {
      id,
      type,
      message,
      isClosing: false
    }

    toasts.value.push(toast)

    // Auto-remove após duração
    setTimeout(() => {
      removeToast(id)
    }, duration)
  }

  /**
   * Remove um toast
   * @param {number} id - ID do toast
   */
  const removeToast = (id) => {
    const index = toasts.value.findIndex(t => t.id === id)
    if (index !== -1) {
      toasts.value[index].isClosing = true

      // Aguardar animação de saída
      setTimeout(() => {
        toasts.value.splice(index, 1)
      }, 300)
    }
  }

  /**
   * Limpa todos os toasts
   */
  const clearAll = () => {
    toasts.value = []
  }

  return {
    toasts,
    success,
    error,
    info,
    warning,
    removeToast,
    clearAll
  }
}
