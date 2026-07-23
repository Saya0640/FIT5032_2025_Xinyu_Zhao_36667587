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
  apiKey: 'AIzaSyCbftE3YDlvPIAKaHUOsuBIy7CD-gOltRE',
  authDomain: 'fit5032-t3-2026-lab7.firebaseapp.com',
  projectId: 'fit5032-t3-2026-lab7',
  storageBucket: 'fit5032-t3-2026-lab7.firebasestorage.app',
  messagingSenderId: '515092326824',
  appId: '1:515092326824:web:22f8c86c8496cfb2db559d'
}

// Initialize Firebase
initializeApp(firebaseConfig)

const auth = getAuth()
onAuthStateChanged(auth, (user) => {
  setFirebaseUser(user)
})
