// Composable para baixar/gerar documento Word

import { ref } from 'vue'

export const useDocumentDownload = () => {
  const isDownloading = ref(false)
  const downloadSuccess = ref(false)
  const downloadError = ref('')

  /**
   * Simula download de documento Word ABNT
   * @param {Object} documentData - Dados do documento (filename, wordCount, etc)
   * @param {string} documentType - Tipo do documento
   * @returns {Promise<boolean>} - True se download iniciado com sucesso
   */
  const downloadDocument = async (documentData, documentType) => {
    try {
      isDownloading.value = true
      downloadError.value = ''
      downloadSuccess.value = false

      // Simula processamento de 1.5s
      await new Promise(resolve => setTimeout(resolve, 1500))

      if (!documentData.fileName) {
        throw new Error('Nome de arquivo inválido')
      }

      // Cria conteúdo simulado do documento
      const documentContent = generateMockWordContent(documentData, documentType)

      // Cria blob
      const blob = new Blob([documentContent], {
        type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
      })

      // Cria URL do blob
      const url = window.URL.createObjectURL(blob)

      // Cria link e dispara download
      const link = document.createElement('a')
      link.href = url
      link.download = documentData.fileName
      document.body.appendChild(link)
      link.click()

      // Limpa
      window.URL.revokeObjectURL(url)
      document.body.removeChild(link)

      downloadSuccess.value = true
      console.log(`✅ Download iniciado: ${documentData.fileName}`)

      return true

    } catch (error) {
      console.error('❌ Erro ao fazer download:', error)
      downloadError.value = error.message || 'Erro ao fazer download'
      return false

    } finally {
      isDownloading.value = false
    }
  }

  /**
   * Gera conteúdo simulado do arquivo Word
   * Este é um conteúdo XML/ZIP simulado
   * @param {Object} documentData - Dados do documento
   * @param {string} documentType - Tipo do documento
   * @returns {string} - Conteúdo do arquivo
   */
  const generateMockWordContent = (documentData, documentType) => {
    const timestamp = new Date().toISOString()

    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<!-- Documento ABNT Simulado - Gerado por Prompt2Docx -->
<!-- Tipo: ${documentType} -->
<!-- Data: ${timestamp} -->
<!-- Palavras: ${documentData.wordCount} | Páginas: ${documentData.pageCount} -->

<!-- Este é um arquivo Word simulado para demonstração -->
<!-- Em produção, seria convertido para formato DOCX real -->

<document>
  <metadata>
    <title>Documento ABNT - ${documentType}</title>
    <author>Prompt2Docx Generator</author>
    <created>${timestamp}</created>
    <subject>Documento formatado em ABNT</subject>
    <description>Documento gerado pelo Prompt2Docx com formatação ABNT completa</description>
  </metadata>

  <formatting>
    <font>Times New Roman</font>
    <fontSize>12pt</fontSize>
    <lineSpacing>1.5</lineSpacing>
    <margins>
      <top>2cm</top>
      <bottom>2cm</bottom>
      <left>3cm</left>
      <right>2cm</right>
    </margins>
    <pageNumbers>enabled</pageNumbers>
    <chapters>ABNT</chapters>
  </formatting>

  <status>
    <wordCount>${documentData.wordCount}</wordCount>
    <pageCount>${documentData.pageCount}</pageCount>
    <fileSize>${documentData.fileSize}</fileSize>
    <processedAt>${timestamp}</processedAt>
  </status>

  <content>
    <!-- Conteúdo principal do documento seria inserido aqui -->
    <!-- Estrutura ABNT com capítulos, seções e referências -->
  </content>
</document>`
  }

  /**
   * Reseta estado
   */
  const reset = () => {
    isDownloading.value = false
    downloadSuccess.value = false
    downloadError.value = ''
  }

  return {
    // Estados
    isDownloading,
    downloadSuccess,
    downloadError,

    // Métodos
    downloadDocument,
    reset
  }
}
