// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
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

const db = getFirestore()
export default db
