<script setup>
// Tela de colar Markdown e gerar documento Word ABNT
// Usuário cola o Markdown processado pelo LLM
// App processa, valida e gera Word com formatação ABNT

import { onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useDocumentStore } from '@/stores/documentStore'
import { useMarkdownProcessor } from '@/composables/useMarkdownProcessor'
import { useDocumentDownload } from '@/composables/useDocumentDownload'

const router = useRouter()
const documentStore = useDocumentStore()
const {
  isProcessing,
  markdown,
  validationErrors,
  processedData,
  processMarkdown,
  getWordCount,
  getEstimatedPages,
  reset
} = useMarkdownProcessor()

const {
  isDownloading,
  downloadSuccess,
  downloadError,
  downloadDocument: performDownload
} = useDocumentDownload()

// Estados computados
const hasErrors = computed(() => validationErrors.value.length > 0)
const wordCount = computed(() => getWordCount())
const estimatedPages = computed(() => getEstimatedPages())
const canProcess = computed(() => markdown.value.trim().length > 0)

// Eventos

/**
 * Volta para a etapa anterior
 */
const handleBack = () => {
  router.push({ name: 'generatePrompt' })
}

/**
 * Processa o Markdown e gera documento
 */
const handleProcess = async () => {
  if (!documentStore.selectedType?.id) {
    alert('Erro: tipo de documento não selecionado')
    router.push({ name: 'selectDocType' })
    return
  }

  try {
    await processMarkdown(documentStore.selectedType.id)
    console.log('✅ Documento pronto para download')
  } catch (error) {
    console.error('❌ Erro:', error)
  }
}

/**
 * Faz download do documento
 */
const handleDownload = async () => {
  if (!processedData.value) {
    alert('Nenhum documento processado ainda')
    return
  }

  const success = await performDownload(processedData.value, documentStore.selectedType?.name)

  if (success) {
    // Animar sucesso
    setTimeout(() => {
      handleReset()
    }, 2000)
  }
}

/**
 * Reseta e volta ao dashboard
 */
const handleReset = () => {
  reset()
  documentStore.resetDocumentFlow()
  router.push({ name: 'dashboard' })
}

/**
 * Limpa o Markdown
 */
const handleClearMarkdown = () => {
  if (confirm('Tem certeza que quer limpar o Markdown?')) {
    markdown.value = ''
  }
}

// Validar tipo ao montar
onMounted(() => {
  if (!documentStore.selectedType?.id) {
    router.push({ name: 'selectDocType' })
  }
})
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
          Cole Seu Markdown
        </h1>
        <p class="text-text-muted">
          Cole o Markdown gerado pelo LLM para processar e gerar documento ABNT
        </p>
      </div>
    </div>

    <!-- Conteúdo -->
    <div class="max-w-6xl mx-auto px-6 py-8">
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Coluna Principal: Textarea -->
        <div class="lg:col-span-2 space-y-4">
          <!-- Card com Textarea -->
          <div class="bg-surface-white rounded-xl shadow-card overflow-hidden">
            <!-- Header do Card -->
            <div class="bg-gradient-to-r from-brand-primary to-brand-secondary p-4 flex justify-between items-center">
              <h3 class="text-white font-semibold text-lg">
                📝 {{ documentStore.selectedType?.name }}
              </h3>
              <button
                v-if="markdown.length > 0"
                @click="handleClearMarkdown"
                class="text-white hover:bg-white/20 px-3 py-1 rounded text-sm font-medium transition-colors"
              >
                🗑️ Limpar
              </button>
            </div>

            <!-- Textarea -->
            <div class="p-6">
              <textarea
                v-model="markdown"
                :disabled="isProcessing"
                placeholder="Cole seu Markdown aqui... (mínimo 50 caracteres)"
                class="w-full h-96 p-4 bg-surface-bg border-2 border-surface-border rounded-lg font-mono text-sm text-brand-primary resize-none focus:outline-none focus:border-brand-action transition-colors disabled:opacity-50"
              ></textarea>

              <!-- Contagem e Estatísticas -->
              <div v-if="markdown.length > 0" class="mt-4 flex gap-4 text-sm text-text-muted">
                <span>📊 Palavras: <strong>{{ wordCount }}</strong></span>
                <span>📄 Páginas est.: <strong>{{ estimatedPages }}</strong></span>
                <span>📝 Caracteres: <strong>{{ markdown.length }}</strong></span>
              </div>
            </div>
          </div>

          <!-- Erros de Validação -->
          <div v-if="hasErrors" class="bg-red-50 border-2 border-red-200 rounded-xl p-4">
            <div class="flex gap-2">
              <span class="text-red-600 font-bold">⚠️</span>
              <ul class="space-y-1 text-sm text-red-600">
                <li v-for="(error, idx) in validationErrors" :key="idx">{{ error }}</li>
              </ul>
            </div>
          </div>

          <!-- Botão Processar -->
          <button
            @click="handleProcess"
            :disabled="!canProcess || isProcessing || processedData !== null"
            :class="[
              'w-full py-4 px-6 font-semibold rounded-lg transition-all duration-300 flex items-center justify-center gap-2 text-lg',
              isProcessing
                ? 'bg-gray-400 text-white opacity-75'
                : processedData
                  ? 'bg-state-success text-white'
                  : 'bg-brand-action hover:bg-blue-600 text-white'
            ]"
          >
            <!-- Ícone dinâmico -->
            <span v-if="isProcessing" class="animate-spin-fast">⏳</span>
            <span v-else-if="processedData">✅</span>
            <span v-else>⚙️</span>

            <!-- Texto dinâmico -->
            {{
              isProcessing
                ? 'Processando documento...'
                : processedData
                  ? 'Documento pronto!'
                  : 'Gerar Documento ABNT'
            }}
          </button>
        </div>

        <!-- Coluna Lateral: Informações e Ações -->
        <div class="space-y-4">
          <!-- Card Informações -->
          <div class="bg-surface-white rounded-xl shadow-card p-6">
            <h4 class="font-semibold text-brand-primary mb-4 flex items-center gap-2">
              <span>ℹ️</span> Informações
            </h4>
            <div class="space-y-3 text-sm text-text-muted">
              <div>
                <strong class="text-brand-primary">Tipo:</strong>
                <p>{{ documentStore.selectedType?.name }}</p>
              </div>
              <div>
                <strong class="text-brand-primary">Status:</strong>
                <p v-if="!processedData" class="text-orange-600">⏳ Aguardando Markdown</p>
                <p v-else class="text-state-success">✅ Pronto para Download</p>
              </div>
              <div v-if="processedData">
                <strong class="text-brand-primary">Palavras:</strong>
                <p>{{ processedData.wordCount }}</p>
              </div>
              <div v-if="processedData">
                <strong class="text-brand-primary">Páginas Est.:</strong>
                <p>{{ processedData.pageCount }}</p>
              </div>
            </div>
          </div>

          <!-- Card Formatação ABNT -->
          <div class="bg-brand-primary/5 border border-brand-primary/20 rounded-xl p-6">
            <h4 class="font-semibold text-brand-primary mb-3 text-sm">
              ✓ Formatação ABNT
            </h4>
            <ul class="space-y-2 text-xs text-text-muted">
              <li>✓ Times New Roman 12pt</li>
              <li>✓ Espaçamento 1.5</li>
              <li>✓ Margens 3cm esquerda</li>
              <li>✓ Margens 2cm demais</li>
              <li>✓ Numeração de páginas</li>
              <li>✓ Referências ABNT</li>
            </ul>
          </div>

          <!-- Card Download -->
          <div v-if="processedData" class="space-y-3">
            <button
              @click="handleDownload"
              :disabled="isDownloading"
              :class="[
                'w-full py-3 px-4 font-semibold rounded-lg transition-all duration-300 flex items-center justify-center gap-2 text-white',
                downloadSuccess
                  ? 'bg-state-success'
                  : isDownloading
                    ? 'bg-gray-400 opacity-75'
                    : 'bg-brand-action hover:bg-blue-600'
              ]"
            >
              <!-- Ícone dinâmico -->
              <span v-if="isDownloading" class="animate-spin-fast">⏳</span>
              <span v-else-if="downloadSuccess">✅</span>
              <span v-else>⬇️</span>

              <!-- Texto dinâmico -->
              {{
                isDownloading
                  ? 'Baixando...'
                  : downloadSuccess
                    ? 'Baixado!'
                    : '⬇️ Baixar Word'
              }}
            </button>

            <!-- Erro Download -->
            <div v-if="downloadError" class="bg-red-50 border border-red-200 rounded-lg p-3 text-xs text-red-600">
              <strong>Erro:</strong> {{ downloadError }}
            </div>

            <!-- Botão Novo Documento -->
            <button
              @click="handleReset"
              class="w-full py-3 px-4 border-2 border-text-muted text-text-muted hover:border-brand-primary hover:text-brand-primary font-semibold rounded-lg transition-colors"
            >
              ✨ Novo Documento
            </button>
          </div>
        </div>
      </div>

      <!-- Card Instruções -->
      <div class="mt-8 bg-brand-primary/5 border border-brand-primary/20 rounded-xl p-6">
        <h4 class="font-semibold text-brand-primary mb-4 flex items-center gap-2">
          <span>📋</span> Como Usar
        </h4>
        <ol class="space-y-2 text-sm text-text-muted">
          <li><strong>1.</strong> Seu LLM gerou um Markdown? Ótimo!</li>
          <li><strong>2.</strong> Cole o Markdown completo nesta área</li>
          <li><strong>3.</strong> Clique em "Gerar Documento ABNT"</li>
          <li><strong>4.</strong> Aguarde o processamento (2-3 segundos)</li>
          <li><strong>5.</strong> Clique em "⬇️ Baixar Word" para obter seu documento</li>
          <li><strong>6.</strong> Abra no Word e faça ajustes finais se necessário</li>
          <li><strong>7.</strong> Pronto! Seu documento ABNT está formatado 🎉</li>
        </ol>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Scrollbar customizado */
textarea::-webkit-scrollbar {
  width: 8px;
}

textarea::-webkit-scrollbar-track {
  background: #f1f5f9;
  border-radius: 10px;
}

textarea::-webkit-scrollbar-thumb {
  background: #64748b;
  border-radius: 10px;
}

textarea::-webkit-scrollbar-thumb:hover {
  background: #0f172a;
}
</style>