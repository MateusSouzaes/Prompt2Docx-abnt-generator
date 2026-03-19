// Sistema de diálogo de confirmação
// Oferece confirmações modais simples

import { ref } from 'vue'

// Estado global do diálogo
const isOpen = ref(false)
const message = ref('')
const title = ref('')
let resolveCallback = null

export const useConfirmDialog = () => {
  /**
   * Abre diálogo de confirmação
   * @param {string} promptTitle - Título do diálogo
   * @param {string} promptMessage - Mensagem de confirmação
   * @returns {Promise<boolean>} - True se confirmado, False se cancelado
   */
  const confirm = (promptTitle, promptMessage) => {
    return new Promise((resolve) => {
      title.value = promptTitle
      message.value = promptMessage
      isOpen.value = true
      resolveCallback = resolve
    })
  }

  /**
   * Confirma a ação
   */
  const handleConfirm = () => {
    isOpen.value = false
    if (resolveCallback) {
      resolveCallback(true)
      resolveCallback = null
    }
  }

  /**
   * Cancela a ação
   */
  const handleCancel = () => {
    isOpen.value = false
    if (resolveCallback) {
      resolveCallback(false)
      resolveCallback = null
    }
  }

  /**
   * Atalho para confirmação simples (OK/Cancelar)
   */
  const ok = async (confirmMessage) => {
    return confirm('Confirmar', confirmMessage)
  }

  /**
   * Atalho para confirmação de exclusão
   */
  const delete_ = async (itemName) => {
    return confirm(
      'Excluir com segurança?',
      `Tem certeza que quer excluir "${itemName}"? Esta ação não pode ser desfeita.`
    )
  }

  return {
    // Estados
    isOpen,
    message,
    title,

    // Métodos
    confirm,
    ok,
    delete_,
    handleConfirm,
    handleCancel
  }
}
