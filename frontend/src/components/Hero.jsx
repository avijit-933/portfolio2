import { motion } from 'framer-motion'
import { FiDownload, FiMail, FiArrowRight, FiGithub, FiLinkedin } from 'react-icons/fi'
import NeuralGlobe from './NeuralGlobe'
import data from '../data/portfolio.json'
import { statEmoji } from '../utils/emoji'

const { profile } = data

export default function Hero() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="hero" className="relative min-h-[100svh] flex items-center overflow-hidden bg-grid-glow">
      <NeuralGlobe />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-bg dark:to-bg pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 pt-28 pb-16 sm:pt-32 sm:pb-20 w-full flex flex-col items-center text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="font-mono text-xs sm:text-sm tracking-widest text-primary mb-4"
        >
          HELLO, I'M
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="font-display text-4xl xs:text-5xl sm:text-6xl md:text-7xl font-bold leading-[1.08] max-w-4xl"
        >
          {profile.name}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="mt-5 text-base sm:text-xl text-gradient font-display font-semibold max-w-2xl px-2"
        >
          {profile.role}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="mt-5 text-sm sm:text-lg opacity-75 max-w-xl px-2"
        >
          {profile.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4 w-full max-w-md sm:max-w-none"
        >
          <a
            href={profile.resumeUrl}
            download
            className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 rounded-full bg-aurora text-bg text-sm sm:text-base font-semibold hover:shadow-glow transition-shadow w-full xs:w-auto"
          >
            <FiDownload /> Download Resume
          </a>
          <button
            onClick={() => scrollTo('projects')}
            className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 rounded-full glass text-sm sm:text-base font-semibold hover:shadow-glow transition-shadow w-full xs:w-auto"
          >
            View Projects <FiArrowRight />
          </button>
          <button
            onClick={() => scrollTo('contact')}
            className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 rounded-full border border-white/15 text-sm sm:text-base font-semibold hover:border-primary/60 transition-colors w-full xs:w-auto"
          >
            <FiMail /> Contact Me
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-7 flex items-center justify-center gap-4"
        >
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="w-11 h-11 rounded-full glass flex items-center justify-center hover:text-primary hover:shadow-glow transition-all">
            <FiLinkedin />
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="w-11 h-11 rounded-full glass flex items-center justify-center hover:text-primary hover:shadow-glow transition-all">
            <FiGithub />
          </a>
          <a href={`mailto:${profile.email}`} className="w-11 h-11 rounded-full glass flex items-center justify-center hover:text-primary hover:shadow-glow transition-all">
            <FiMail />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.95 }}
          className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 w-full max-w-2xl"
        >
          {profile.stats.map((s) => (
            <div key={s.label} className="glass rounded-2xl px-3 py-4 sm:px-4 sm:py-5 text-center">
              <div className="text-lg mb-1">{statEmoji(s.label)}</div>
              <div className="font-display text-xl sm:text-2xl font-bold text-gradient">{s.value}</div>
              <div className="text-[11px] sm:text-xs mt-1 opacity-70">{s.label}</div>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, repeat: Infinity, repeatType: 'reverse', duration: 1.2 }}
          className="hidden sm:flex mt-14 flex-col items-center gap-2 opacity-50"
        >
          <span className="text-[10px] font-mono tracking-widest">SCROLL</span>
          <div className="w-5 h-8 rounded-full border border-white/30 flex items-start justify-center p-1.5">
            <div className="w-1 h-1.5 rounded-full bg-primary animate-float" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
