// Central place for talking to the FastAPI backend.
// Set VITE_API_URL in a .env file to point at your deployed backend,
// e.g. VITE_API_URL=https://api.avijitpatra.dev
const API_URL = import.meta.env.VITE_API_URL || 'https://avijit-portfolio-backend.onrender.com'

export async function sendContactMessage(payload) {
  const res = await fetch(`${API_URL}/api/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.detail || 'Failed to send message')
  }
  return res.json()
}

export async function sendChatMessage(message) {
  const res = await fetch(`${API_URL}/api/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message }),
  })
  if (!res.ok) throw new Error('Chat request failed')
  return res.json()
}
