<script setup>
// Card individual de documento com ações

defineProps({
  // Dados do documento
  document: {
    type: Object,
    required: true
  },
  // Modo de visualização
  viewMode: {
    type: String,
    default: 'grid', // 'grid' ou 'list'
    validator: (value) => ['grid', 'list'].includes(value)
  }
})

const emit = defineEmits(['delete', 'open', 'edit'])

// Métodos para emitir eventos com dados adicionais
const handleDelete = () => {
  emit('delete', document.id, document.name)
}

// Mapeamento de ícones por tipo de documento
const getDocumentIcon = (type) => {
  const iconMap = {
    'TCC': '📚',
    'Monografia': '📖',
    'Artigo Científico': '🔬',
    'Dissertação de Mestrado': '🎓',
    'Tese de Doutorado': '🏆',
    'Projeto de Pesquisa': '🔭',
    'Relatório de Estágio': '📋',
    'Novo Documento': '✨'
  }
  return iconMap[type] || '📄'
}

// Cor do badge de status
const getStatusColor = (status) => {
  return status === 'finalizado' 
    ? 'bg-green-100 text-green-700' 
    : 'bg-yellow-100 text-yellow-700'
}

// Texto do status
const getStatusText = (status) => {
  return status === 'finalizado' ? 'Finalizado' : 'Rascunho'
}
</script>

<template>
  <!-- Card Grid View -->
  <div v-if="viewMode === 'grid'" class="group cursor-pointer">
    <div class="bg-surface-white rounded-xl shadow-card hover:shadow-lift transition-all duration-300 overflow-hidden hover:translate-y-1">
      <!-- Header do Card -->
      <div class="bg-gradient-to-r from-brand-primary to-brand-secondary p-6 min-h-24 flex items-center justify-center">
        <span class="text-5xl">{{ getDocumentIcon(document.type) }}</span>
      </div>

      <!-- Conteúdo -->
      <div class="p-4">
        <!-- Título -->
        <h3 class="font-semibold text-brand-primary line-clamp-2 group-hover:text-brand-action transition-colors">
          {{ document.name }}
        </h3>

        <!-- Tipo -->
        <p class="text-xs text-text-muted mt-2">{{ document.type }}</p>

        <!-- Status Badge -->
        <div class="mt-3 flex items-center gap-2">
          <span :class="['text-xs px-2 py-1 rounded-full font-medium', getStatusColor(document.status)]">
            {{ getStatusText(document.status) }}
          </span>
        </div>

        <!-- Footer com data e tamanho -->
        <div class="mt-4 pt-4 border-t border-surface-border text-xs text-text-muted flex justify-between">
          <span>{{ document.size }}</span>
          <span>{{ new Date(document.updatedAt).toLocaleDateString('pt-BR') }}</span>
        </div>
      </div>

      <!-- Ações (aparecem no hover) -->
      <div class="hidden group-hover:flex bg-surface-hover border-t border-surface-border p-3 gap-2">
        <button 
          @click="$emit('open')"
          class="flex-1 px-3 py-2 bg-brand-action text-white rounded text-xs font-medium hover:bg-blue-600 transition-colors"
        >
          Abrir
        </button>
        <button 
          @click="handleDelete"
          class="px-3 py-2 bg-red-100 text-red-600 rounded text-xs font-medium hover:bg-red-200 transition-colors"
        >
          🗑️
        </button>
      </div>
    </div>
  </div>

  <!-- Card List View -->
  <div v-else class="bg-surface-white rounded-lg shadow-premium hover:shadow-card p-4 flex items-center justify-between group cursor-pointer transition-all">
    <!-- Info esquerda -->
    <div class="flex items-center gap-4 flex-1">
      <span class="text-2xl">{{ getDocumentIcon(document.type) }}</span>
      
      <div class="flex-1 min-w-0">
        <h3 class="font-semibold text-brand-primary group-hover:text-brand-action transition-colors line-clamp-1">
          {{ document.name }}
        </h3>
        <p class="text-xs text-text-muted">
          {{ document.type }} • {{ document.size }} • {{ new Date(document.updatedAt).toLocaleDateString('pt-BR') }}
        </p>
      </div>
    </div>

    <!-- Status e Ações -->
    <div class="flex items-center gap-3 ml-4">
      <span :class="['text-xs px-2 py-1 rounded-full font-medium', getStatusColor(document.status)]">
        {{ getStatusText(document.status) }}
      </span>

      <div class="hidden group-hover:flex gap-2">
        <button 
          @click="$emit('open')"
          class="px-3 py-1 bg-brand-action text-white rounded text-xs font-medium hover:bg-blue-600 transition-colors"
        >
          Abrir
        </button>
        <button 
          @click="handleDelete"
          class="px-3 py-1 bg-red-100 text-red-600 rounded text-xs font-medium hover:bg-red-200 transition-colors"
        >
          🗑️
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Animações customizadas */
.line-clamp-1 {
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 1;
  line-clamp: 1;
}

.line-clamp-2 {
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  line-clamp: 2;
}
</style>
