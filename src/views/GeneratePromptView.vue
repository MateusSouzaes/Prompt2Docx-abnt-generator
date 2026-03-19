<script setup>
// Tela de geração e cópia do prompt mestre
// Usuário vê o prompt e copia para colar no ChatGPT/Gemini/Claude

import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useDocumentStore } from '@/stores/documentStore'
import { useDocumentGenerator } from '@/composables/useDocumentGenerator'
import { useCopyToClipboard } from '@/composables/useCopyToClipboard'

const router = useRouter()
const documentStore = useDocumentStore()
const { isGenerating, generatedPrompt, generatePrompt } = useDocumentGenerator()
const { isCopying, copySuccess, copyToClipboard } = useCopyToClipboard()

// Gerar prompt ao montar o componente
onMounted(async () => {
  if (!documentStore.selectedType?.id) {
    // Se não houver tipo selecionado, voltar
    router.push({ name: 'selectDocType' })
    return
  }

  // Gerar prompt para o tipo selecionado
  await generatePrompt(documentStore.selectedType.id)
})

/**
 * Copia o prompt gerado
 */
const handleCopyPrompt = async () => {
  if (!generatedPrompt.value) return

  const success = await copyToClipboard(generatedPrompt.value)
  if (success) {
    console.log('✅ Prompt copiado!')
  }
}

/**
 * Volta para seleção de tipo
 */
const handleBack = () => {
  router.push({ name: 'selectDocType' })
}

/**
 * Vai para próxima etapa (colar markdown)
 */
const handleNext = () => {
  router.push({ name: 'pasteMarkdown' })
}
</script>

<template>
  <div class="min-h-screen bg-surface-bg">
    <!-- Header -->
    <div class="bg-surface-white border-b border-surface-border shadow-premium">
      <div class="max-w-4xl mx-auto px-6 py-8">
        <div class="flex items-center gap-3 mb-4">
          <button 
            @click="handleBack"
            class="px-4 py-2 text-text-muted hover:text-brand-primary transition-colors text-sm font-medium"
          >
            ← Voltar
          </button>
        </div>

        <h1 class="text-4xl font-bold text-brand-primary mb-2">
          Seu Prompt Mestre
        </h1>
        <p class="text-text-muted">
          Copie este prompt e cole no seu LLM favorito (ChatGPT, Gemini, Claude)
        </p>
      </div>
    </div>

    <!-- Conteúdo -->
    <div class="max-w-4xl mx-auto px-6 py-12">
      <!-- Loading State -->
      <div v-if="isGenerating" class="bg-surface-white rounded-xl shadow-card p-8 text-center">
        <div class="flex flex-col items-center gap-4">
          <div class="text-5xl animate-spin-fast">⌛</div>
          <h3 class="text-lg font-semibold text-brand-primary">Gerando seu prompt...</h3>
          <p class="text-text-muted">Esto levará alguns segundos</p>
        </div>
      </div>

      <!-- Prompt Gerado -->
      <div v-else-if="generatedPrompt" class="space-y-6">
        <!-- Card com Prompt -->
        <div class="bg-surface-white rounded-xl shadow-card overflow-hidden">
          <!-- Header do Card -->
          <div class="bg-gradient-to-r from-brand-primary to-brand-secondary p-4">
            <h3 class="text-white font-semibold text-lg">
              📝 {{ documentStore.selectedType?.name }}
            </h3>
          </div>

          <!-- Conteúdo do Prompt -->
          <div class="p-8">
            <!-- Prompt em Read-Only -->
            <textarea
              :value="generatedPrompt"
              readonly
              class="w-full h-96 p-4 bg-surface-bg border border-surface-border rounded-lg font-mono text-sm text-brand-primary resize-none focus:outline-none"
              placeholder="Seu prompt aparecerá aqui..."
            ></textarea>

            <!-- Botão Copiar com Estados -->
            <div class="mt-6 flex gap-4">
              <button
                @click="handleCopyPrompt"
                :disabled="isCopying"
                :class="[
                  'flex-1 py-3 px-6 font-semibold rounded-lg transition-all duration-300 flex items-center justify-center gap-2 text-lg',
                  copySuccess
                    ? 'bg-state-success text-white'
                    : 'bg-brand-action hover:bg-blue-600 text-white',
                  isCopying && 'opacity-75'
                ]"
              >
                <!-- Ícone dinâmico -->
                <span v-if="copySuccess">✅</span>
                <span v-else-if="isCopying" class="animate-spin-fast">⏳</span>
                <span v-else>📋</span>

                <!-- Texto dinâmico -->
                {{ copySuccess ? 'Copiado!' : isCopying ? 'Copiando...' : 'Copiar Prompt' }}
              </button>
            </div>
          </div>
        </div>

        <!-- Instruções -->
        <div class="bg-brand-primary/5 border border-brand-primary/20 rounded-xl p-6">
          <h4 class="font-semibold text-brand-primary mb-4">📋 Próximos Passos:</h4>
          <ol class="space-y-2 text-sm text-text-muted">
            <li><strong>1.</strong> Clique em "Copiar Prompt"</li>
            <li><strong>2.</strong> Abra seu LLM favorito (ChatGPT, Gemini ou Claude)</li>
            <li><strong>3.</strong> Cole o prompt e complemente com seus detalhes específicos</li>
            <li><strong>4.</strong> Execute e obtenha o Markdown</li>
            <li><strong>5.</strong> Volta aqui, cole o Markdown e gere seu documento Word ABNT</li>
          </ol>
        </div>

        <!-- Botões de Navegação -->
        <div class="flex gap-4 justify-center mt-8">
          <button 
            @click="handleBack"
            class="px-8 py-3 border-2 border-text-muted text-text-muted hover:border-brand-primary hover:text-brand-primary font-semibold rounded-lg transition-colors"
          >
            Voltar
          </button>

          <button 
            @click="handleNext"
            class="px-8 py-3 bg-brand-action hover:bg-blue-600 text-white font-semibold rounded-lg transition-colors flex items-center gap-2"
          >
            Próximo: Colar Markdown →
          </button>
        </div>
      </div>

      <!-- Erro State -->
      <div v-else class="bg-red-50 border border-red-200 rounded-xl p-8 text-center">
        <div class="text-4xl mb-4">⚠️</div>
        <h3 class="text-lg font-semibold text-red-600 mb-2">Erro ao Gerar Prompt</h3>
        <p class="text-red-500 mb-6">Tente novamente ou selecione outro tipo de documento</p>
        <button 
          @click="handleBack"
          class="px-6 py-3 bg-brand-action text-white font-semibold rounded-lg hover:bg-blue-600 transition-colors"
        >
          Voltar e Tentar Novamente
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Estilos customizados */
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