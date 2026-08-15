import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMessageCircle, FiX, FiSend, FiCpu } from 'react-icons/fi'
import { sendChatMessage } from '../api'
import data from '../data/portfolio.json'

const WELCOME = `Hi! I'm ${data.profile.name}'s AI assistant. Ask me about his projects, internships, skills, certifications, or how to get in touch.`

export default function AIAssistant() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([{ role: 'assistant', text: WELCOME }])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [suggestions, setSuggestions] = useState([
    'Tell me about Avijit',
    'What projects has he built?',
    'What technologies does he know?',
  ])
  const endRef = useRef(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, open])

  const ask = async (text) => {
    if (!text.trim() || loading) return
    setMessages((m) => [...m, { role: 'user', text }])
    setInput('')
    setLoading(true)
    try {
      const res = await sendChatMessage(text)
      setMessages((m) => [...m, { role: 'assistant', text: res.reply }])
      if (res.suggestions?.length) setSuggestions(res.suggestions.slice(0, 3))
    } catch (err) {
      setMessages((m) => [
        ...m,
        { role: 'assistant', text: "I couldn't reach the assistant service. Please make sure the backend is running." },
      ])
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <motion.button
        onClick={() => setOpen((o) => !o)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 z-[90] w-14 h-14 rounded-full bg-aurora text-bg flex items-center justify-center shadow-glow"
        aria-label="Open AI assistant"
      >
        {open ? <FiX size={22} /> : <FiMessageCircle size={22} />}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            className="fixed bottom-24 right-6 z-[90] w-[90vw] max-w-sm h-[70vh] max-h-[520px] glass rounded-3xl flex flex-col overflow-hidden"
          >
            <div className="px-5 py-4 border-b border-white/10 flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-aurora flex items-center justify-center text-bg">
                <FiCpu size={16} />
              </div>
              <div>
                <p className="font-display font-semibold text-sm">Ask about Avijit</p>
                <p className="text-xs opacity-60">AI assistant · powered by portfolio data</p>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                      m.role === 'user' ? 'bg-aurora text-bg' : 'bg-white/8 border border-white/10'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="rounded-2xl px-4 py-2.5 text-sm bg-white/8 border border-white/10 opacity-70">
                    Typing…
                  </div>
                </div>
              )}
              <div ref={endRef} />
            </div>

            <div className="px-4 pb-2 flex flex-wrap gap-2">
              {suggestions.map((s) => (
                <button
                  key={s}
                  onClick={() => ask(s)}
                  className="text-xs px-3 py-1.5 rounded-full bg-white/5 border border-white/10 hover:border-primary/50 transition-colors"
                >
                  {s}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => { e.preventDefault(); ask(input) }}
              className="p-3 border-t border-white/10 flex items-center gap-2"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask a question…"
                className="flex-1 bg-white/5 border border-white/10 rounded-full px-4 py-2.5 text-sm outline-none focus:border-primary/60"
              />
              <button
                type="submit"
                disabled={loading}
                className="w-10 h-10 shrink-0 rounded-full bg-aurora text-bg flex items-center justify-center disabled:opacity-60"
              >
                <FiSend size={16} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
