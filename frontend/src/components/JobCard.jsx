export default function JobCard({ job, onChat }) {
  const scoreColor = job.score >= 80 ? 'bg-green-500' : job.score >= 60 ? 'bg-yellow-500' : 'bg-red-500'
  return (
    <div className="card-glass p-5">
      <div className="flex items-center justify-between">
        <h4 className="text-lg font-semibold">🔹 {job.title}</h4>
        <span className="text-sm text-zinc-300">{job.score}% match</span>
      </div>
      <div className="mt-3 h-2 w-full bg-zinc-800 rounded">
        <div className={`h-2 ${scoreColor} rounded`} style={{ width: `${job.score}%` }} />
      </div>
      <div className="mt-4">
        <div className="text-sm text-zinc-300">Missing Skills:</div>
        <div className="mt-2 flex flex-wrap gap-2">
          {job.missingSkills.map(s => <span key={s} className="bg-brand-50/10 border border-brand-600/30 text-brand-50 px-2 py-0.5 rounded-full text-xs">{s}</span>)}
        </div>
      </div>
      <button onClick={()=>onChat(job)} className="mt-4 btn-primary">
        Chat About This Job
      </button>
    </div>
  )
}


