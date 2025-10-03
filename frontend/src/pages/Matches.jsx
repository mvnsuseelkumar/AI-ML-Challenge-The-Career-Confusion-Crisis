import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import JobCard from '../components/JobCard'

export default function Matches() {
  const navigate = useNavigate()
  const [jobs, setJobs] = useState([])

  useEffect(() => {
    // Mock jobs for now
    setJobs([
      { id: '1', title: 'Data Analyst', score: 82, missingSkills: ['Tableau', 'PowerBI'] },
      { id: '2', title: 'ML Engineer', score: 75, missingSkills: ['TensorFlow', 'MLOps'] },
      { id: '3', title: 'Backend Developer', score: 70, missingSkills: ['Docker', 'SQLAlchemy'] },
    ])
  }, [])

  const goToChat = (job) => {
    navigate('/chat', { state: { job } })
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex">
      <aside className="w-64 bg-zinc-900/60 border-r border-white/5 p-5">Menu</aside>
      <main className="flex-1 p-8">
        <h2 className="text-2xl font-semibold">Your Job Matches</h2>
        <div className="mt-6 grid md:grid-cols-2 gap-6">
          {jobs.map(j => <JobCard key={j.id} job={j} onChat={goToChat} />)}
        </div>
      </main>
    </div>
  )
}


