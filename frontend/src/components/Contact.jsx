import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiSend, FiDownload, FiLinkedin, FiGithub, FiMail } from 'react-icons/fi'
import data from '../data/portfolio.json'
import SectionHeading from './SectionHeading'
import { sendContactMessage } from '../api'

const initialForm = { name: '', email: '', subject: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [errorMsg, setErrorMsg] = useState('')

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const onSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    setErrorMsg('')
    try {
      await sendContactMessage(form)
      setStatus('success')
      setForm(initialForm)
    } catch (err) {
      setStatus('error')
      setErrorMsg(err.message || 'Something went wrong. Please try again.')
    }
  }

  return (
    <section id="contact" className="relative py-28 px-6 max-w-5xl mx-auto">
      <SectionHeading eyebrow="CONTACT" title="Let's build something intelligent together" />

      <div className="grid md:grid-cols-[1fr_1.3fr] gap-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass rounded-3xl p-8 flex flex-col gap-5"
        >
          <div>
            <p className="text-sm opacity-60">Email</p>
            <a href={`mailto:${data.profile.email}`} className="font-mono text-primary hover:underline">{data.profile.email}</a>
          </div>
          <div className="flex gap-3 mt-2">
            <a href={data.profile.linkedin} target="_blank" rel="noreferrer" className="w-11 h-11 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:text-primary hover:border-primary/60 transition-colors">
              <FiLinkedin />
            </a>
            <a href={data.profile.github} target="_blank" rel="noreferrer" className="w-11 h-11 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:text-primary hover:border-primary/60 transition-colors">
              <FiGithub />
            </a>
            <a href={`mailto:${data.profile.email}`} className="w-11 h-11 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:text-primary hover:border-primary/60 transition-colors">
              <FiMail />
            </a>
          </div>
          <a
            href={data.profile.resumeUrl}
            download
            className="mt-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-aurora text-bg font-semibold hover:shadow-glow transition-shadow"
          >
            <FiDownload /> Download Resume
          </a>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          onSubmit={onSubmit}
          className="glass rounded-3xl p-8 space-y-4"
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <input
              required name="name" value={form.name} onChange={onChange}
              placeholder="Your name"
              className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary/60 transition-colors"
            />
            <input
              required type="email" name="email" value={form.email} onChange={onChange}
              placeholder="Your email"
              className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary/60 transition-colors"
            />
          </div>
          <input
            required name="subject" value={form.subject} onChange={onChange}
            placeholder="Subject"
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary/60 transition-colors"
          />
          <textarea
            required name="message" value={form.message} onChange={onChange}
            placeholder="Your message" rows={5}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary/60 transition-colors resize-none"
          />
          <button
            type="submit"
            disabled={status === 'sending'}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-aurora text-bg font-semibold hover:shadow-glow transition-shadow disabled:opacity-60"
          >
            <FiSend /> {status === 'sending' ? 'Sending…' : 'Send Message'}
          </button>

          {status === 'success' && (
            <p className="text-sm text-accent">Message sent — thanks for reaching out! I'll reply soon.</p>
          )}
          {status === 'error' && (
            <p className="text-sm text-red-400">{errorMsg}</p>
          )}
        </motion.form>
      </div>
    </section>
  )
}
