import { ref } from 'vue'

export const isAuthenticated = ref(false)
export const firebaseUser = ref(null)
export const firebaseRole = ref(null)

const validUsername = 'admin'
const validPassword = 'password123'
const adminEmails = ['saya@example.com']

export const login = (username, password) => {
  const isValid = username === validUsername && password === validPassword
  isAuthenticated.value = isValid
  return isValid
}

export const logout = () => {
  isAuthenticated.value = false
}

export const setFirebaseUser = (user) => {
  firebaseUser.value = user

  if (!user) {
    firebaseRole.value = null
    return
  }

  firebaseRole.value = adminEmails.includes(user.email) ? 'admin' : 'user'
}
