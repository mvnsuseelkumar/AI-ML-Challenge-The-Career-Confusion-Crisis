import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import ChatWindow from '../components/ChatWindow'

export default function Chat() {
  const { state } = useLocation()
  const job = state?.job || null
  const [messages, setMessages] = useState([
    job ? { role: 'assistant', content: `Let's discuss ${job.title}. Ask me how to get fully ready.` } :
          { role: 'assistant', content: 'Hi! Ask me about your job matches or skills.' }
  ])
  const [loading, setLoading] = useState(false)

  const onSend = async (text) => {
    setMessages(m => [...m, { role: 'user', content: text }])
    setLoading(true)
    setTimeout(() => {
      setMessages(m => [...m, { role: 'assistant', content: 'You are 80% ready. Focus on Tableau and PowerBI for 2-3 weeks.' }])
      setLoading(false)
    }, 700)
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex">
      <aside className="w-64 bg-zinc-900/60 border-r border-white/5 p-5">Menu</aside>
      <main className="flex-1 p-8">
        <h2 className="text-2xl font-semibold">{job ? `Job Selected: ${job.title}` : 'Career Chat Assistant'}</h2>
        <div className="mt-6">
          <ChatWindow messages={messages} onSend={onSend} loading={loading} />
        </div>
      </main>
    </div>
  )
}


