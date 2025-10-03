import { useState } from 'react'

export default function SkillInput({ skills, onChange, placeholder }) {
  const [value, setValue] = useState('')

  const add = () => {
    const v = value.trim()
    if (!v) return
    if (!skills.includes(v)) onChange([...skills, v])
    setValue('')
  }

  const remove = (s) => onChange(skills.filter(x => x !== s))

  const onKeyDown = (e) => { if (e.key === 'Enter') add() }

  return (
    <div className="mt-3">
      <div className="flex gap-2">
        <input value={value} onChange={(e)=>setValue(e.target.value)} onKeyDown={onKeyDown}
          placeholder={placeholder} className="w-full bg-zinc-900 border border-white/10 rounded px-3 py-2 text-zinc-100 placeholder:text-zinc-500" />
        <button onClick={add} className="px-3 rounded bg-zinc-800 hover:bg-zinc-700">Add</button>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {skills.map(s => (
          <span key={s} className="bg-brand-50/10 border border-brand-600/30 text-brand-50 px-3 py-1 rounded-full text-sm flex items-center gap-2">
            {s}
            <button onClick={()=>remove(s)} className="text-brand-200 hover:text-brand-50">×</button>
          </span>
        ))}
      </div>
    </div>
  )
}


