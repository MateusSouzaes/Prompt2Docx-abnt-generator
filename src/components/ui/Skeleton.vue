<script setup>
// Componente de skeleton (placeholder durante carregamento)

defineProps({
  // Tipo de skeleton: 'card', 'text', 'circle'
  type: {
    type: String,
    default: 'card'
  },
  // Número de linhas para skeleton text
  lines: {
    type: Number,
    default: 3
  }
})
</script>

<template>
  <!-- Skeleton Card (usado para cards de documentos) -->
  <div v-if="type === 'card'" class="animate-pulse">
    <div class="bg-gray-200 rounded-lg h-48 mb-3"></div>
    <div class="bg-gray-200 rounded h-4 w-3/4 mb-2"></div>
    <div class="bg-gray-200 rounded h-3 w-1/2"></div>
  </div>

  <!-- Skeleton Text (usado para listas) -->
  <div v-else-if="type === 'text'" class="space-y-2 animate-pulse">
    <div v-for="i in lines" :key="i" class="bg-gray-200 rounded h-4 w-full" :style="{ width: i < lines ? '100%' : '75%' }"></div>
  </div>

  <!-- Skeleton Circle (usado para avatares) -->
  <div v-else-if="type === 'circle'" class="animate-pulse">
    <div class="bg-gray-200 rounded-full h-12 w-12"></div>
  </div>
</template>

<style scoped>
/* Animação de pulse já vem do Tailwind, mas podemos refiná-la */
.animate-pulse {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

@keyframes pulse {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}
</style>
