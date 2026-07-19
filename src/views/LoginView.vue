<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { login } from '../auth'

const username = ref('')
const password = ref('')
const errorMessage = ref('')

const route = useRoute()
const router = useRouter()

const handleLogin = () => {
  if (login(username.value, password.value)) {
    const redirect = typeof route.query.redirect === 'string' ? route.query.redirect : '/about'
    router.replace(redirect)
    return
  }

  errorMessage.value = 'Invalid username or password.'
}
</script>

<template>
  <div class="row justify-content-center mt-5">
    <div class="col-12 col-md-6 col-lg-4">
      <h1 class="text-center mb-4">Member Login</h1>

      <form @submit.prevent="handleLogin">
        <div class="mb-3">
          <label for="login-username" class="form-label">Username</label>
          <input
            id="login-username"
            v-model="username"
            type="text"
            class="form-control"
            autocomplete="username"
            required
          />
        </div>

        <div class="mb-3">
          <label for="login-password" class="form-label">Password</label>
          <input
            id="login-password"
            v-model="password"
            type="password"
            class="form-control"
            autocomplete="current-password"
            required
          />
        </div>

        <div v-if="errorMessage" class="alert alert-danger" role="alert">
          {{ errorMessage }}
        </div>

        <button type="submit" class="btn btn-primary w-100">Login</button>
      </form>

      <p class="text-muted text-center mt-3">Use admin / password123</p>
    </div>
  </div>
</template>
