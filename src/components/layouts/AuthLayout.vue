<script setup>
// AuthLayout é o container para páginas públicas (Login, Recuperação de Senha, etc)
// Ele não tem header, sidebar ou navegação. Apenas a tela de autenticação pura.

import { RouterView } from 'vue-router'
</script>

<template>
  <!-- 
    Container principal centralizado
    - min-h-screen: ocupa toda altura da tela
    - bg-surface-bg: usa a cor de fundo corporativa
    - flex + items-center + justify-center: centraliza o conteúdo na tela
  -->
  <div class="min-h-screen bg-surface-bg flex items-center justify-center p-4">
    <!-- 
      RouterView renderiza a página (LoginView) dentro deste layout
    -->
    <RouterView />
  </div>
</template>

<style scoped>
/* Animações específicas do AuthLayout podem ficar aqui */
</style>