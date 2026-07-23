<template>
  <h1>Sign in</h1>
  <p><input v-model="email" type="email" placeholder="Email" /></p>
  <p><input v-model="password" type="password" placeholder="Password" /></p>
  <p><button @click="signin">Sign in via Firebase</button></p>
</template>

<script setup>
import { ref } from 'vue'
import { getAuth, signInWithEmailAndPassword } from 'firebase/auth'
import { useRouter } from 'vue-router'
import { firebaseRole, setFirebaseUser } from '../auth'

const email = ref('')
const password = ref('')
const router = useRouter()

const signin = () => {
  const auth = getAuth()

  signInWithEmailAndPassword(auth, email.value, password.value)
    .then((userCredential) => {
      setFirebaseUser(userCredential.user)
      console.log('Firebase Login Successful')
      console.log('Current user:', userCredential.user.email)
      console.log('Current role:', firebaseRole.value)
      router.push('/')
    })
    .catch((error) => {
      console.log(error.code)
      console.log(error.message)
    })
}
</script>
