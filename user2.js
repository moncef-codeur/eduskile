import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import axios from 'axios'

export const useUserStore = defineStore('user', () => {
  const token = ref(localStorage.getItem('access_token') || '')
  const profile = ref(null)
  const error = ref(null)
  const loading = ref(false)

  const isAuthenticated = computed(() => !!token.value)

  function setToken(t) {
    token.value = t
    if (t) {
      localStorage.setItem('access_token', t)
      axios.defaults.headers.common['Authorization'] = `Bearer ${t}`
    } else {
      localStorage.removeItem('access_token')
      delete axios.defaults.headers.common['Authorization']
    }
  }

  async function login(email, password) {
    loading.value = true
    error.value = null
    
    try {
      const { data } = await axios.post('/api/auth/login', { email, password })
      setToken(data.access_token)
      await fetchProfile()
      return { success: true }
    } catch (err) {
      console.error('Erreur de connexion:', err)
      const errorMessage = err.response?.data?.detail || 'Erreur de connexion. Vérifiez vos identifiants.'
      error.value = errorMessage
      return { success: false, error: errorMessage }
    } finally {
      loading.value = false
    }
  }

  async function register(payload) {
    loading.value = true
    error.value = null
    
    try {
      await axios.post('/api/auth/register', payload)
      await login(payload.email, payload.password)
      return { success: true }
    } catch (err) {
      console.error('Erreur d\'inscription:', err)
      const errorMessage = err.response?.data?.detail || 'Erreur lors de l\'inscription.'
      error.value = errorMessage
      return { success: false, error: errorMessage }
    } finally {
      loading.value = false
    }
  }

  async function fetchProfile() {
    if (!isAuthenticated.value) return
    
    loading.value = true
    error.value = null
    
    try {
      const { data } = await axios.get('/api/user/profile')
      profile.value = data
      return { success: true, data }
    } catch (err) {
      console.error('Erreur lors de la récupération du profil:', err)
      
      // Si le token est invalide, déconnecter l'utilisateur
      if (err.response?.status === 401) {
        logout()
      }
      
      const errorMessage = err.response?.data?.detail || 'Impossible de récupérer le profil.'
      error.value = errorMessage
      return { success: false, error: errorMessage }
    } finally {
      loading.value = false
    }
  }

  function logout() {
    setToken('')
    profile.value = null
    error.value = null
  }

  function clearError() {
    error.value = null
  }

  // Initialisation : récupérer le profil si un token existe
  if (token.value) {
    axios.defaults.headers.common['Authorization'] = `Bearer ${token.value}`
    fetchProfile().catch(() => {
      // Si la récupération échoue, déconnecter silencieusement
      logout()
    })
  }

  return {
    token,
    profile,
    error,
    loading,
    isAuthenticated,
    setToken,
    login,
    register,
    fetchProfile,
    logout,
    clearError
  }
})

