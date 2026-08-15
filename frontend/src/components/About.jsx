import { motion } from 'framer-motion'
import { FiCpu, FiTarget, FiLayers } from 'react-icons/fi'
import data from '../data/portfolio.json'
import SectionHeading from './SectionHeading'

const HIGHLIGHTS = [
  { icon: FiCpu, title: 'AI & ML', text: 'Deep Learning, Computer Vision, NLP & RAG systems' },
  { icon: FiLayers, title: 'Full Stack', text: 'React, FastAPI & production-grade web apps' },
  { icon: FiTarget, title: 'Goal-Driven', text: 'Working toward impactful, real-world AI products' },
]

export default function About() {
  const { profile } = data
  // To show your photo, add the image file to frontend/public/ (e.g.
  // public/avijit.jpg) and set profile.photoUrl to "/avijit.jpg" in
  // src/data/portfolio.json. Falls back to the "AP" monogram if unset.
  const photo = profile.photoUrl || null

  return (
    <section id="about" className="relative py-24 sm:py-28 px-6 max-w-7xl mx-auto">
      <SectionHeading eyebrow="ABOUT ME" title="The person behind the models" />

      <div className="grid md:grid-cols-[300px_1fr] gap-10 md:gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto md:mx-0"
        >
          <div className="relative w-56 h-56 sm:w-64 sm:h-64 mx-auto">
            <div className="absolute -inset-3 rounded-full bg-aurora blur-2xl opacity-40 animate-pulse-slow" />
            <div className="absolute inset-0 rounded-full border-2 border-dashed border-primary/40 animate-[spin_18s_linear_infinite]" />
            <div className="relative w-full h-full rounded-full glass border-2 border-primary/40 flex items-center justify-center overflow-hidden">
              {photo ? (
                <img src={photo} alt={profile.name} className="w-full h-full object-cover" />
              ) : (
                <span className="font-display text-6xl font-bold text-gradient">AP</span>
              )}
            </div>
          </div>
        </motion.div>

        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="glass rounded-3xl p-6 sm:p-8"
          >
            <p className="text-base sm:text-lg leading-relaxed opacity-90">{profile.summary}</p>
          </motion.div>

          <div className="grid sm:grid-cols-3 gap-4">
            {HIGHLIGHTS.map((h, i) => (
              <motion.div
                key={h.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.15 + i * 0.1 }}
                className="glass rounded-2xl p-5 hover:shadow-glow transition-shadow"
              >
                <div className="w-10 h-10 rounded-xl bg-aurora flex items-center justify-center text-bg mb-3">
                  <h.icon size={18} />
                </div>
                <p className="font-display font-semibold text-sm">{h.title}</p>
                <p className="text-xs opacity-60 mt-1.5 leading-relaxed">{h.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
