<script setup>
// Tela de seleção de tipo de documento
// Usuário escolhe qual tipo de doc vai gerar (TCC, Monografia, etc)

import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useDocumentStore } from '@/stores/documentStore'
import { DOCUMENT_TYPES } from '@/utils/documentTypes'

const router = useRouter()
const documentStore = useDocumentStore()

// Estado
const selectedType = ref(null)

/**
 * Seleciona um tipo de documento
 */
const selectDocumentType = (type) => {
  selectedType.value = type.id
}

/**
 * Vai para próxima etapa (geração de prompt)
 */
const handleNext = () => {
  if (!selectedType.value) {
    alert('Por favor, selecione um tipo de documento')
    return
  }

  // Guardar tipo na store
  const selectedDoc = DOCUMENT_TYPES.find(doc => doc.id === selectedType.value)
  documentStore.setSelectedType({
    id: selectedDoc.id,
    name: selectedDoc.name,
    label: selectedDoc.label,
    template: selectedDoc.template
  })

  console.log('✅ Tipo selecionado:', selectedDoc.name)

  // Navegar para próxima tela
  router.push({ name: 'generatePrompt' })
}

/**
 * Volta para dashboard
 */
const handleBack = () => {
  router.push({ name: 'dashboard' })
}
</script>

<template>
  <div class="min-h-screen bg-surface-bg">
    <!-- Header -->
    <div class="bg-surface-white border-b border-surface-border shadow-premium">
      <div class="max-w-6xl mx-auto px-6 py-8">
        <div class="flex items-center gap-3 mb-4">
          <button 
            @click="handleBack"
            class="px-4 py-2 text-text-muted hover:text-brand-primary transition-colors text-sm font-medium"
          >
            ← Voltar
          </button>
        </div>

        <h1 class="text-4xl font-bold text-brand-primary mb-2">
          Selecione o Tipo de Documento
        </h1>
        <p class="text-text-muted">
          Escolha o formato ABNT que você precisa. Cada tipo tem suas normas específicas.
        </p>
      </div>
    </div>

    <!-- Conteúdo -->
    <div class="max-w-6xl mx-auto px-6 py-12">
      <!-- Grid de Cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <button
          v-for="type in DOCUMENT_TYPES"
          :key="type.id"
          @click="selectDocumentType(type)"
          :class="[
            'group relative p-6 rounded-xl transition-all duration-300 cursor-pointer',
            'bg-surface-white border-2 hover:shadow-lift',
            selectedType === type.id
              ? 'border-brand-action bg-brand-action/5 shadow-card'
              : 'border-transparent hover:border-brand-action/30'
          ]"
        >
          <!-- Ícone -->
          <div class="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
            {{ type.icon }}
          </div>

          <!-- Nome -->
          <h3 class="text-lg font-semibold text-brand-primary mb-2 line-clamp-2">
            {{ type.name }}
          </h3>

          <!-- Descrição -->
          <p class="text-sm text-text-muted line-clamp-3">
            {{ type.description }}
          </p>

          <!-- Checkbox visual -->
          <div 
            v-if="selectedType === type.id"
            class="absolute top-4 right-4 flex items-center justify-center w-6 h-6 bg-brand-action text-white rounded-full animate-pulse"
          >
            ✓
          </div>
        </button>
      </div>

      <!-- Botão Próximo -->
      <div class="flex items-center justify-center gap-4">
        <button 
          @click="handleBack"
          class="px-8 py-3 border-2 border-text-muted text-text-muted hover:border-brand-primary hover:text-brand-primary text-lg font-semibold rounded-lg transition-colors"
        >
          Cancelar
        </button>

        <button 
          @click="handleNext"
          :disabled="!selectedType"
          :class="[
            'px-8 py-3 text-lg font-semibold rounded-lg transition-all duration-300 flex items-center gap-2',
            selectedType
              ? 'bg-brand-action hover:bg-blue-600 text-white cursor-pointer'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          ]"
        >
          Próximo
          <span v-if="selectedType" class="ml-2">→</span>
        </button>
      </div>

      <!-- Info Footer -->
      <div class="mt-16 p-6 bg-brand-primary/5 border border-brand-primary/20 rounded-lg">
        <p class="text-sm text-text-muted">
          💡 <strong class="text-brand-primary">Dica:</strong> 
          O tipo de documento determina as normas ABNT que serão aplicadas. Escolha com cuidado para garantir que seu documento esteja 100% em conformidade.
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Estilos específicos da página */
.line-clamp-2 {
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  line-clamp: 2;
}

.line-clamp-3 {
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  line-clamp: 3;
}
</style>