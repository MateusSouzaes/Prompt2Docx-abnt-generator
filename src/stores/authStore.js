import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  const token = ref(localStorage.getItem('authToken') || '')
  const user = ref(null)

  const isAuthenticated = computed(() => Boolean(token.value))

  function setAuth(payload) {
    token.value = payload.token
    user.value = payload.user
    localStorage.setItem('authToken', payload.token)
  }

  function clearAuth() {
    token.value = ''
    user.value = null
    localStorage.removeItem('authToken')
  }

  return {
    token,
    user,
    isAuthenticated,
    setAuth,
    clearAuth
  }
})