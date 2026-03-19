// Composable para copiar texto para clipboard com feedback visual

import { ref } from 'vue'

export const useCopyToClipboard = () => {
  // Estado de cópia
  const isCopying = ref(false)
  const copySuccess = ref(false)

  /**
   * Copia texto para clipboard
   * @param {string} text - Texto a copiar
   * @param {number} successDuration - Tempo em ms para manter sucesso (padrão 2000)
   */
  const copyToClipboard = async (text, successDuration = 2000) => {
    try {
      isCopying.value = true

      // Usar API moderna do Clipboard
      await navigator.clipboard.writeText(text)

      // Mostrar sucesso
      copySuccess.value = true
      console.log('✅ Texto copiado para clipboard')

      // Reset após duração especificada
      setTimeout(() => {
        copySuccess.value = false
      }, successDuration)

      return true

    } catch (error) {
      console.error('❌ Erro ao copiar para clipboard:', error)

      // Fallback para método antigo (se moderno falhar)
      try {
        const textArea = document.createElement('textarea')
        textArea.value = text
        document.body.appendChild(textArea)
        textArea.select()
        document.execCommand('copy')
        document.body.removeChild(textArea)

        copySuccess.value = true
        setTimeout(() => {
          copySuccess.value = false
        }, successDuration)

        return true

      } catch (fallbackError) {
        console.error('❌ Fallback também falhou:', fallbackError)
        return false
      }

    } finally {
      isCopying.value = false
    }
  }

  return {
    isCopying,
    copySuccess,
    copyToClipboard
  }
}
