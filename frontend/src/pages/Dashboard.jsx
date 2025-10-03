import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { signOut } from 'firebase/auth'
import { auth, db, storage } from '../firebase'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage'
import SkillInput from '../components/SkillInput'

export default function Dashboard() {
  const user = auth.currentUser
  const [skills, setSkills] = useState([])
  const [resumeUrl, setResumeUrl] = useState('')
  const [resumeFile, setResumeFile] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (!user) return
    const load = async () => {
      const snap = await getDoc(doc(db, 'users', user.uid))
      if (snap.exists()) {
        const d = snap.data()
        setSkills(d.skills || [])
        setResumeUrl(d.resumeUrl || '')
      }
    }
    load()
  }, [user])

  const saveProfile = async () => {
    if (!user) return
    await setDoc(doc(db, 'users', user.uid), { skills, resumeUrl }, { merge: true })
    alert('Profile saved')
  }

  const uploadResume = async () => {
    if (!user || !resumeFile) return
    const r = ref(storage, `resumes/${user.uid}/${resumeFile.name}`)
    await uploadBytes(r, resumeFile)
    const url = await getDownloadURL(r)
    setResumeUrl(url)
  }

  const findMatches = async () => {
    navigate('/matches')
  }

  const logout = async () => {
    await signOut(auth)
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex">
      <aside className="w-64 bg-zinc-900/60 border-r border-white/5 p-5 space-y-4">
        <div className="text-xl font-semibold">Menu</div>
        <button className="text-left w-full px-3 py-2 rounded hover:bg-zinc-800" onClick={() => navigate('/dashboard')}>Profile</button>
        <button className="text-left w-full px-3 py-2 rounded hover:bg-zinc-800" onClick={() => navigate('/matches')}>Matches</button>
        <button className="text-left w-full px-3 py-2 rounded hover:bg-zinc-800" onClick={() => navigate('/chat')}>Chat</button>
        <button className="text-left w-full px-3 py-2 rounded hover:bg-zinc-800 text-red-400" onClick={logout}>Logout</button>
      </aside>

      <main className="flex-1 p-8">
        <h2 className="text-2xl font-semibold">Hi, {user?.displayName?.split(' ')[0] || 'there'} 👋</h2>

        <section className="mt-6 card-glass p-6">
          <h3 className="text-lg font-medium">Add Your Skills</h3>
          <SkillInput skills={skills} onChange={setSkills} placeholder="Type a skill and press Enter..." />
          <button className="mt-4 px-4 py-2 rounded bg-zinc-800 hover:bg-zinc-700" onClick={saveProfile}>Save Profile</button>
        </section>

        <section className="mt-6 card-glass p-6">
          <h3 className="text-lg font-medium">Upload Resume</h3>
          <div className="mt-3 flex items-center gap-3">
            <input className="file:mr-3 file:btn-primary file:cursor-pointer file:px-3 file:py-1.5 file:rounded" type="file" accept=".pdf,.doc,.docx" onChange={(e)=>setResumeFile(e.target.files?.[0]||null)} />
            <button onClick={uploadResume} className="btn-primary">Upload</button>
          </div>
          {resumeUrl && <p className="text-sm text-zinc-300 mt-2">Uploaded: <a className="text-brand-600 underline" href={resumeUrl} target="_blank" rel="noreferrer">resume</a></p>}
        </section>

        <div className="mt-8">
          <button onClick={findMatches} className="btn-primary px-6 py-3 rounded-lg">Find My Job Matches</button>
        </div>
      </main>
    </div>
  )
}


