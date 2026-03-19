<script setup>
// Componente exibido quando workspace está vazio

defineEmits(['create-new'])
</script>

<template>
  <div class="min-h-96 flex flex-col items-center justify-center">
    <!-- Ilustração -->
    <div class="text-9xl mb-6 opacity-50">📁</div>

    <!-- Mensagem -->
    <h2 class="text-2xl font-bold text-brand-primary mb-2">
      Nenhum documento ainda
    </h2>
    <p class="text-text-muted mb-8 text-center max-w-md">
      Comece criando seu primeiro documento e transforme textos em docs ABNT formatados
    </p>

    <!-- Botão CTA -->
    <button 
      @click="$emit('create-new')"
      class="px-6 py-3 bg-brand-action hover:bg-blue-600 text-white font-medium rounded-lg transition-colors"
    >
      ✨ Criar Novo Documento
    </button>
  </div>
</template>

<style scoped>
/* Sem estilos customizados, apenas Tailwind */
</style>
