import { ref } from 'vue'

export const isAuthenticated = ref(false)

const validUsername = 'admin'
const validPassword = 'password123'

export const login = (username, password) => {
  const isValid = username === validUsername && password === validPassword
  isAuthenticated.value = isValid
  return isValid
}

export const logout = () => {
  isAuthenticated.value = false
}
