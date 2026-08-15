// Small helpers that map content to a relevant emoji, used to give each
// card/box a quick visual identity without needing custom icon art.

export function statEmoji(label) {
  const l = label.toLowerCase()
  if (l.includes('intern')) return '💼'
  if (l.includes('certificat')) return '📜'
  if (l.includes('ai') || l.includes('ml') || l.includes('focus')) return '🤖'
  if (l.includes('hackathon')) return '🏆'
  return '⭐'
}

export function issuerEmoji(issuer) {
  const i = issuer.toLowerCase()
  if (i.includes('nptel')) return '🎓'
  if (i.includes('anthropic')) return '🤖'
  if (i.includes('udemy')) return '📚'
  if (i.includes('coursera')) return '🌐'
  if (i.includes('google')) return '🔍'
  if (i.includes('microsoft')) return '🪟'
  return '📄'
}

export function projectEmoji(name) {
  const n = name.toLowerCase()
  if (n.includes('interview')) return '🎙️'
  if (n.includes('attendance') || n.includes('opencv') || n.includes('face')) return '📷'
  if (n.includes('rag') || n.includes('chatbot')) return '💬'
  return '🚀'
}

export function techEmoji(tech) {
  const t = tech.toLowerCase()
  const map = {
    python: '🐍', java: '☕', javascript: '📜', c: '🔧',
    'machine learning': '🧠', 'deep learning': '🧠', 'computer vision': '👁️',
    nlp: '💬', rag: '🔎', numpy: '🔢', pandas: '🐼', matplotlib: '📊',
    'scikit-learn': '📈', react: '⚛️', html: '🧱', css: '🎨',
    'tailwind css': '🎨', fastapi: '⚡', git: '🌿', github: '🐙',
    'vs code': '🖥️', docker: '🐳', mysql: '🗄️', 'data analysis': '📊',
  }
  return map[t] || '🔹'
}

export function hackathonEmoji() {
  return '🏆'
}

export function internshipEmoji() {
  return '💼'
}
