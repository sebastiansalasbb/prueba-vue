import { ref } from 'vue'

const isLogged = ref(false)

export const useAuth = () => {
  const login = () => {
    isLogged.value = true
  }

  const logout = () => {
    isLogged.value = false
  }

  return {
    isLogged,
    login,
    logout,
  }
}
