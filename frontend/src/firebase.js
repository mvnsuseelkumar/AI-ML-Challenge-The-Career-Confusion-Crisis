import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'

const firebaseConfig = {
  apiKey: 'AIzaSyBerEjhaDgzH3x-xtgsb2HCYmfGt0obaHM',
  authDomain: 'career-matcher-65ac1.firebaseapp.com',
  projectId: 'career-matcher-65ac1',
  storageBucket: 'career-matcher-65ac1.firebasestorage.app',
  messagingSenderId: '346866398269',
  appId: '1:346866398269:web:0a1ebdb280e6e5cb0ba654'
}

export const isFirebaseConfigured = true

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export const db = getFirestore(app)
export const storage = getStorage(app)


