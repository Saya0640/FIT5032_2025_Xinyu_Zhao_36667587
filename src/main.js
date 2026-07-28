// import './assets/main.css'
// import '@/assets/style.css'
import 'bootstrap/dist/css/bootstrap.min.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

import PrimeVue from 'primevue/config'
import Aura from '@primevue/themes/aura'
import { setFirebaseUser } from './auth'
// import DataTable from 'primevue/datatable'
// import Column from 'primevue/Column'

const app = createApp(App)
app.use(PrimeVue, { theme: { preset: Aura } })
app.use(router)
// app.component('DataTable', DataTable)
// app.component('Column', Column)

app.mount('#app')

// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app'
import { getAuth, onAuthStateChanged } from 'firebase/auth'
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAJ8p6zaHQlBw26SCpycaZrDyg1cfdpQmg",
  authDomain: "fit5032-58833.firebaseapp.com",
  projectId: "fit5032-58833",
  storageBucket: "fit5032-58833.firebasestorage.app",
  messagingSenderId: "1020905758860",
  appId: "1:1020905758860:web:3adce0fde8f6aa06c29ba9"
};

// Initialize Firebase
initializeApp(firebaseConfig)

const auth = getAuth()
onAuthStateChanged(auth, (user) => {
  setFirebaseUser(user)
})
