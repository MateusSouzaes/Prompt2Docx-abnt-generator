// Composable para processar e validar Markdown

import { ref } from 'vue'
import { generateDocumentMock } from '@/services/mockApi'

export const useMarkdownProcessor = () => {
  // Estados
  const isProcessing = ref(false)
  const markdown = ref('')
  const validationErrors = ref([])
  const processedData = ref(null)

  /**
   * Valida o Markdown antes de processar
   * @returns {Array} - Array de erros (vazio se válido)
   */
  const validateMarkdown = () => {
    const errors = []

    // Validação 1: Campo vazio
    if (!markdown.value.trim()) {
      errors.push('❌ Cole seu Markdown aqui')
    }

    // Validação 2: Tamanho mínimo
    if (markdown.value.trim().length < 50) {
      errors.push('⚠️ Markdown muito pequeno (mín. 50 caracteres)')
    }

    // Validação 3: Valida sintaxe Markdown básica
    if (markdown.value.trim().length > 0) {
      // Verifica se tem alguma estrutura de Markdown
      const hasHeadings = /^#{1,6}\s+/m.test(markdown.value)
      const hasBold = /\*\*.+?\*\*/.test(markdown.value)
      const hasItalic = /_.+?_/.test(markdown.value)
      const hasLists = /^[\*\-\+]\s+/m.test(markdown.value)
      const hasParagraphs = markdown.value.split('\n').filter(line => line.trim().length > 0).length > 1

      if (!hasHeadings && !hasBold && !hasItalic && !hasLists && !hasParagraphs) {
        console.warn('⚠️ Markdown sem estrutura detectada. Será processado como texto plano.')
      }
    }

    validationErrors.value = errors
    return errors
  }

  /**
   * Processa o Markdown e gera documento ABNT
   * @param {string} documentType - Tipo do documento
   * @returns {Promise<Object>} - Dados do documento processado
   */
  const processMarkdown = async (documentType) => {
    // Validar antes de processar
    const errors = validateMarkdown()
    if (errors.length > 0 && errors[0].includes('❌')) {
      // Apenas erro crítico (vazio) impede processamento
      throw new Error(errors[0])
    }

    try {
      isProcessing.value = true
      validationErrors.value = []

      console.log('⏳ Processando Markdown para:', documentType)

      // Chamar API mock
      const result = await generateDocumentMock(markdown.value, documentType)

      // Armazenar resultado
      processedData.value = result

      console.log('✅ Documento processado com sucesso')
      return result

    } catch (err) {
      console.error('❌ Erro ao processar:', err)
      validationErrors.value = [err.message]
      throw err

    } finally {
      isProcessing.value = false
    }
  }

  /**
   * Limpa o estado
   */
  const reset = () => {
    markdown.value = ''
    validationErrors.value = []
    processedData.value = null
    isProcessing.value = false
  }

  /**
   * Conta palavras no Markdown
   */
  const getWordCount = () => {
    if (!markdown.value) return 0
    return markdown.value.split(/\s+/).filter(word => word.length > 0).length
  }

  /**
   * Estima número de páginas (300 palavras/página em ABNT)
   */
  const getEstimatedPages = () => {
    const words = getWordCount()
    return Math.max(1, Math.ceil(words / 300))
  }

  return {
    // Estados
    isProcessing,
    markdown,
    validationErrors,
    processedData,

    // Métodos
    validateMarkdown,
    processMarkdown,
    reset,
    getWordCount,
    getEstimatedPages
  }
}
