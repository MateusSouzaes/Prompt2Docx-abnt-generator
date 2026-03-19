<script setup>
// BLOCO 6: Importar Toast e ConfirmDialog globais
import { RouterView } from 'vue-router'
import Toast from '@/components/ui/Toast.vue'
import ConfirmDialog from '@/components/ui/ConfirmDialog.vue'
</script>

<template>
  <!-- 
    Ponto de entrada da aplicação com componentes globais
    
    Estrutura:
    1. RouterView: renderiza layout + página conforme rota
    2. Toast: notificações não-intrusivas no canto superior direito
    3. ConfirmDialog: modais de confirmação bloqueantes
  -->
  <RouterView />

  <!-- Componentes globais (renderizados uma única vez) -->
  <Toast />
  <ConfirmDialog />
</template>

<style scoped>
/* 
  App.vue não tem estilos próprios.
  Todos os estilos vêm de:
  - TailwindCSS global
  - Variables em src/styles/theme.css
  - Animações em src/styles/animations.css
*/
</style>