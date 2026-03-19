<script setup>
// Dashboard principal - mostra workspace com documentos

import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useWorkspace } from '@/composables/useWorkspace'
import { useToast } from '@/composables/useToast'
import { useConfirmDialog } from '@/composables/useConfirmDialog'
import DocumentCard from '@/components/workspace/DocumentCard.vue'
import EmptyState from '@/components/workspace/EmptyState.vue'
import Skeleton from '@/components/ui/Skeleton.vue'

const router = useRouter()
const {
  isLoading,
  documents,
  hasDocuments,
  viewMode,
  loadDocuments,
  deleteDocument,
  toggleViewMode,
  formatDate
} = useWorkspace()

const { success: showSuccess, error: showError } = useToast()
const { delete_: confirmDelete } = useConfirmDialog()

// Carregar documentos ao montar o componente
onMounted(() => {
  loadDocuments()
})

// Handlers
const handleNewDocument = () => {
  router.push({ name: 'selectDocType' })
}

const handleOpenDocument = (document) => {
  // Guardar documento selecionado e ir para tela de edição
  console.log('Abrir documento:', document)
  router.push({ name: 'selectDocType' })
}

const handleDeleteDocument = async (documentId, documentName) => {
  const confirmed = await confirmDelete(documentName)
  if (confirmed) {
    try {
      await deleteDocument(documentId)
      showSuccess('📄 Documento deletado com sucesso')
    } catch (error) {
      showError('❌ Erro ao deletar documento')
    }
  }
}
</script>

<template>
  <div class="min-h-screen bg-surface-bg">
    <!-- Header do Dashboard -->
    <div class="bg-surface-white border-b border-surface-border shadow-premium">
      <div class="max-w-7xl mx-auto px-6 py-8">
        <!-- Título -->
        <div class="flex items-center justify-between mb-6">
          <div>
            <h1 class="text-4xl font-bold text-brand-primary">
              Meus Documentos
            </h1>
            <p class="text-text-muted mt-2">
              Gerencie seus documentos em formatação ABNT
            </p>
          </div>

          <!-- Botão Novo Documento -->
          <button 
            @click="handleNewDocument"
            class="px-6 py-3 bg-brand-action hover:bg-blue-600 text-white font-semibold rounded-lg transition-colors flex items-center gap-2"
          >
            ✨ Novo Documento
          </button>
        </div>

        <!-- Controles de visualização -->
        <div class="flex items-center gap-3">
          <!-- Contador -->
          <span class="text-sm text-text-muted">
            {{ documents.length }} {{ documents.length === 1 ? 'documento' : 'documentos' }}
          </span>

          <!-- Toggle Grid/List -->
          <div class="ml-auto flex items-center gap-2 bg-surface-bg rounded-lg p-1">
            <button 
              @click="toggleViewMode('grid')"
              :class="[
                'px-3 py-2 rounded transition-colors text-sm font-medium',
                viewMode === 'grid'
                  ? 'bg-brand-action text-white'
                  : 'text-text-muted hover:text-brand-primary'
              ]"
            >
              ⊞ Grade
            </button>
            <button 
              @click="toggleViewMode('list')"
              :class="[
                'px-3 py-2 rounded transition-colors text-sm font-medium',
                viewMode === 'list'
                  ? 'bg-brand-action text-white'
                  : 'text-text-muted hover:text-brand-primary'
              ]"
            >
              ≡ Lista
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Conteúdo principal -->
    <div class="max-w-7xl mx-auto px-6 py-12">
      <!-- Loading State -->
      <div v-if="isLoading" :class="['grid gap-6', viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'space-y-4']">
        <Skeleton v-for="i in 6" :key="i" type="card" />
      </div>

      <!-- Empty State -->
      <EmptyState v-else-if="!hasDocuments" @create-new="handleNewDocument" />

      <!-- Grid View -->
      <div v-else-if="viewMode === 'grid'" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <DocumentCard 
          v-for="doc in documents"
          :key="doc.id"
          :document="doc"
          :view-mode="viewMode"
          @open="handleOpenDocument(doc)"
          @delete="(id, name) => handleDeleteDocument(id, name)"
        />
      </div>

      <!-- List View -->
      <div v-else class="space-y-3">
        <DocumentCard 
          v-for="doc in documents"
          :key="doc.id"
          :document="doc"
          :view-mode="viewMode"
          @open="handleOpenDocument(doc)"
          @delete="(id, name) => handleDeleteDocument(id, name)"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Sem estilos customizados */
</style>