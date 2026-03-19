// Composable para gerenciar state do workspace (documentos, pastas, etc)

import { ref, computed } from 'vue'
import { useWorkspaceStore } from '@/stores/workspaceStore'
import { fetchDocumentsMock, deleteDocumentMock, createDocumentMock } from '@/services/mockApi'

export const useWorkspace = () => {
  // Referência à store do workspace
  const workspaceStore = useWorkspaceStore()

  // Estados locais
  const isLoading = ref(false)
  const isCreating = ref(false)
  const error = ref('')
  const viewMode = ref('grid') // 'grid' ou 'list'

  /**
   * Carrega documentos do usuário
   */
  const loadDocuments = async () => {
    try {
      isLoading.value = true
      error.value = ''

      // Buscar documentos da API mock
      const documents = await fetchDocumentsMock()

      // Guardar na store
      workspaceStore.setWorkspaceData({
        folders: [],
        files: documents
      })

      console.log('✅ Documentos carregados:', documents.length)

    } catch (err) {
      console.error('❌ Erro ao carregar documentos:', err)
      error.value = 'Erro ao carregar documentos. Tente novamente.'

    } finally {
      isLoading.value = false
    }
  }

  /**
   * Cria novo documento
   */
  const createNewDocument = async (name) => {
    try {
      if (!name || !name.trim()) {
        error.value = 'Nome do documento é obrigatório'
        return false
      }

      isCreating.value = true
      error.value = ''

      // Criar documento na API mock
      const newDoc = await createDocumentMock(name)

      // Adicionar à lista local
      const currentFiles = workspaceStore.files
      workspaceStore.setWorkspaceData({
        folders: workspaceStore.folders,
        files: [newDoc, ...currentFiles]
      })

      console.log('✅ Documento criado:', newDoc)
      return true

    } catch (err) {
      console.error('❌ Erro ao criar documento:', err)
      error.value = 'Erro ao criar documento. Tente novamente.'
      return false

    } finally {
      isCreating.value = false
    }
  }

  /**
   * Deleta um documento
   */
  const deleteDocument = async (documentId) => {
    try {
      // Confirmar deleção
      if (!confirm('Tem certeza que deseja deletar este documento?')) {
        return false
      }

      isLoading.value = true
      error.value = ''

      // Deletar via API mock
      await deleteDocumentMock(documentId)

      // Remover da lista local
      const updatedFiles = workspaceStore.files.filter(doc => doc.id !== documentId)
      workspaceStore.setWorkspaceData({
        folders: workspaceStore.folders,
        files: updatedFiles
      })

      console.log('✅ Documento deletado:', documentId)
      return true

    } catch (err) {
      console.error('❌ Erro ao deletar documento:', err)
      error.value = 'Erro ao deletar documento. Tente novamente.'
      return false

    } finally {
      isLoading.value = false
    }
  }

  /**
   * Alterna modo de visualização
   */
  const toggleViewMode = (mode) => {
    viewMode.value = mode
    workspaceStore.setViewMode(mode)
  }

  /**
   * Formata data para exibição legível
   */
  const formatDate = (dateString) => {
    const date = new Date(dateString)
    const hoje = new Date()
    const ontem = new Date(hoje)
    ontem.setDate(ontem.getDate() - 1)

    // Se foi hoje
    if (date.toDateString() === hoje.toDateString()) {
      return `Hoje às ${date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}`
    }
    // Se foi ontem
    if (date.toDateString() === ontem.toDateString()) {
      return `Ontem às ${date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}`
    }
    // Outros dias
    return date.toLocaleDateString('pt-BR', { year: 'numeric', month: 'short', day: 'numeric' })
  }

  // Computados
  const documents = computed(() => workspaceStore.files)
  const totalDocuments = computed(() => documents.value.length)
  const hasDocuments = computed(() => totalDocuments.value > 0)

  return {
    // Estados
    isLoading,
    isCreating,
    error,
    viewMode,
    documents,
    totalDocuments,
    hasDocuments,

    // Métodos
    loadDocuments,
    createNewDocument,
    deleteDocument,
    toggleViewMode,
    formatDate
  }
}
