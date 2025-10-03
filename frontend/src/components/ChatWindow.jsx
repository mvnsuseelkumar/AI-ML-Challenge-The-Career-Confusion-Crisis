import { useState } from 'react'

export default function ChatWindow({ messages, onSend, loading }) {
  const [value, setValue] = useState('')

  const send = () => {
    const v = value.trim()
    if (!v) return
    onSend(v)
    setValue('')
  }

  return (
    <div className="flex flex-col h-[70vh] card-glass">
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((m, i) => (
          <div key={i} className={`max-w-[80%] px-4 py-2 rounded-lg ${m.role === 'assistant' ? 'bg-brand-50/10 border border-brand-600/30 text-brand-50 self-start' : 'bg-emerald-500/15 border border-emerald-400/30 text-emerald-200 self-end ml-auto'}`}>
            {m.content}
          </div>
        ))}
        {loading && <div className="text-sm text-zinc-400">AI is typing…</div>}
      </div>
      <div className="border-t border-white/5 p-3 flex gap-2">
        <input className="flex-1 bg-zinc-900 border border-white/10 rounded px-3 py-2 text-zinc-100 placeholder:text-zinc-500" placeholder="Type your question..." value={value} onChange={(e)=>setValue(e.target.value)} onKeyDown={(e)=>e.key==='Enter'&&send()} />
        <button className="btn-primary" onClick={send}>Send</button>
      </div>
    </div>
  )
}


