import { useState } from 'react'
import { signInWithPopup, signInWithRedirect, GoogleAuthProvider } from 'firebase/auth'
import { useNavigate } from 'react-router-dom'
import { auth, isFirebaseConfigured } from '../firebase'

export default function Home() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)

  const handleLogin = async () => {
    try {
      if (!isFirebaseConfigured) {
        alert('Firebase is not configured. Please set VITE_FIREBASE_* in .env')
        return
      }
      setLoading(true)
      await signInWithPopup(auth, new GoogleAuthProvider())
      navigate('/dashboard')
    } catch (e) {
      const code = e?.code || 'unknown'
      const msg = e?.message || 'Login failed'
      if (code === 'auth/popup-blocked' || code === 'auth/cancelled-popup-request') {
        try {
          await signInWithRedirect(auth, new GoogleAuthProvider())
          return
        } catch (e2) {
          alert(`Login failed: ${e2.code || ''} ${e2.message || ''}`)
        }
      } else {
        alert(`Login failed: ${code} ${msg}`)
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-zinc-950 via-zinc-950 to-zinc-900">
      <div className="card-glass p-10 w-full max-w-xl text-center">
        <h1 className="text-4xl font-extrabold tracking-tight">AI Career Companion</h1>
        <p className="text-zinc-300 mt-3">Discover jobs that fit your skills and learn what’s missing.</p>
        <button disabled={loading} onClick={handleLogin} className="mt-8 w-full btn-primary disabled:opacity-60">
          Sign in with Google
        </button>
      </div>
    </div>
  )
}


