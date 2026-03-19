// Composable para gerar prompts otimizados para documentos ABNT

import { ref } from 'vue'
import { generatePromptMock } from '@/services/mockApi'

export const useDocumentGenerator = () => {
  // Estados
  const isGenerating = ref(false)
  const generatedPrompt = ref('')
  const error = ref('')

  /**
   * Gera prompt mestre para tipo de documento
   * @param {string} documentType - Tipo do documento (tcc, monografia, etc)
   * @returns {Promise<string>} - Prompt gerado
   */
  const generatePrompt = async (documentType) => {
    try {
      isGenerating.value = true
      error.value = ''
      generatedPrompt.value = ''

      // Validar tipo
      if (!documentType) {
        throw new Error('Tipo de documento não especificado')
      }

      console.log('⏳ Gerando prompt para:', documentType)

      // Chamar API mock
      const prompt = await generatePromptMock(documentType)

      // Armazenar prompt
      generatedPrompt.value = prompt

      console.log('✅ Prompt gerado com sucesso')
      return prompt

    } catch (err) {
      console.error('❌ Erro ao gerar prompt:', err)
      error.value = err.message || 'Erro ao gerar prompt'
      return null

    } finally {
      isGenerating.value = false
    }
  }

  /**
   * Reseta estado do gerador
   */
  const reset = () => {
    generatedPrompt.value = ''
    error.value = ''
    isGenerating.value = false
  }

  return {
    // Estados
    isGenerating,
    generatedPrompt,
    error,

    // Métodos
    generatePrompt,
    reset
  }
}
