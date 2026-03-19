// Composable para encapsular toda lógica de autenticação
// Segue padrão de composables do Vue 3 com Composition API

import { ref, computed } from 'vue'
import { useAuthStore } from '@/stores/authStore'
import { loginMock, logoutMock, validateTokenMock } from '@/services/mockApi'

export const useAuth = () => {
  // Referência à store de autenticação
  const authStore = useAuthStore()

  // Estados locais de formulário e feedback
  const isLoading = ref(false)
  const errors = ref({})
  const successMessage = ref('')

  // Validação de campos
  const validateForm = (email, password) => {
    const newErrors = {}

    // Email vazio?
    if (!email || !email.trim()) {
      newErrors.email = 'Email é obrigatório'
    }
    // Email válido?
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Email inválido'
    }

    // Senha vazio?
    if (!password || !password.trim()) {
      newErrors.password = 'Senha é obrigatória'
    }
    // Senha muito curta?
    else if (password.length < 3) {
      newErrors.password = 'Senha deve ter no mínimo 3 caracteres'
    }

    errors.value = newErrors
    return Object.keys(newErrors).length === 0
  }

  /**
   * Faz login do usuário
   * @param {string} email - Email do usuário
   * @param {string} password - Senha do usuário
   * @returns {Promise<boolean>} - True se login bem sucedido
   */
  const login = async (email, password) => {
    try {
      // Limpar mensagens anteriores
      errors.value = {}
      successMessage.value = ''

      // Validar formulário antes de tentar login
      if (!validateForm(email, password)) {
        return false
      }

      // Mostrar loading
      isLoading.value = true

      // Chamar API mock (em produção seria a API real)
      const response = await loginMock(email, password)

      // Guardar dados na store Pinia
      authStore.setAuth({
        token: response.token,
        user: response.user
      })

      // Sucesso!
      successMessage.value = `Bem-vindo, ${response.user.name}!`

      console.log('✅ Login bem sucedido:', response.user)
      return true

    } catch (error) {
      // Tratar erro
      console.error('❌ Erro no login:', error)
      errors.value.general = error.message || 'Erro ao fazer login'
      return false

    } finally {
      // Sempre desligar loading
      isLoading.value = false
    }
  }

  /**
   * Faz logout do usuário
   */
  const logout = async () => {
    try {
      isLoading.value = true

      // Chamar API mock
      await logoutMock()

      // Limpar dados da store
      authStore.clearAuth()

      console.log('✅ Logout bem sucedido')

    } catch (error) {
      console.error('❌ Erro no logout:', error)
    } finally {
      isLoading.value = false
    }
  }

  /**
   * Verificar se usuário ainda está autenticado
   */
  const verifyAuth = async () => {
    try {
      const token = localStorage.getItem('authToken')

      if (!token) {
        return false
      }

      // Validar token com API mock
      const isValid = await validateTokenMock(token)

      if (!isValid) {
        authStore.clearAuth()
        return false
      }

      return true

    } catch (error) {
      console.error('❌ Erro ao verificar autenticação:', error)
      return false
    }
  }

  // Computed para verificar se está carregando ou autenticado
  const isAuthenticated = computed(() => authStore.isAuthenticated)

  return {
    // Estados
    isLoading,
    errors,
    successMessage,
    isAuthenticated,

    // Métodos
    login,
    logout,
    verifyAuth,
    validateForm
  }
}