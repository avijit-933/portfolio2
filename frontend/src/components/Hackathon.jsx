import { motion } from 'framer-motion'
import { FiAward, FiExternalLink } from 'react-icons/fi'
import { GiTrophyCup, GiMedal } from 'react-icons/gi'
import data from '../data/portfolio.json'
import SectionHeading from './SectionHeading'

export default function Hackathon() {
  return (
    <section className="relative py-24 sm:py-28 px-6 max-w-4xl mx-auto">
      <SectionHeading eyebrow="ACHIEVEMENT" title="Hackathon" />

      {data.hackathons.map((h) => (
        <motion.div
          key={h.event}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative glass rounded-[2rem] p-8 sm:p-12 text-center overflow-hidden"
        >
          {/* ambient glow */}
          <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-72 h-72 rounded-full bg-accent/20 blur-3xl pointer-events-none" />

          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, type: 'spring' }}
            className="relative w-28 h-28 sm:w-32 sm:h-32 mx-auto mb-6"
          >
            <div className="absolute inset-0 rounded-full border-2 border-dashed border-accent/50 animate-[spin_14s_linear_infinite]" />
            <div className="absolute inset-3 rounded-full bg-aurora/10 blur-md" />
            <div className="relative w-full h-full rounded-full glass flex items-center justify-center">
              <motion.div
                animate={{ rotate: [0, -8, 8, -8, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 1.5 }}
              >
                <GiTrophyCup size={48} className="text-accent" />
              </motion.div>
            </div>
          </motion.div>

          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 border border-accent/30 text-accent text-xs font-mono tracking-wide font-semibold">
            🏆 {h.achievement.toUpperCase()}
          </span>

          <h3 className="mt-5 font-display text-3xl sm:text-4xl font-bold">{h.event}</h3>

          <p className="mt-5 opacity-70 leading-relaxed max-w-xl mx-auto text-sm sm:text-base">
            Competed with teams from around the state to architect, develop, and present
            a cutting-edge software solution under time pressure — {data.profile.name} and
            his team clinched <span className="text-white font-semibold">First Position</span>,
            outperforming other finalists.
          </p>

          <div className="mt-7 pt-7 border-t border-white/10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm">
            <span className="inline-flex items-center gap-2 opacity-80">
              <GiMedal className="text-primary" /> 1st Place Trophy
            </span>
            <span className="w-1 h-1 rounded-full bg-white/30 hidden sm:inline-block" />
            <span className="inline-flex items-center gap-2 opacity-80">
              <FiAward className="text-secondary" /> State-Level Recognition
            </span>
          </div>

          <a
            href={h.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center gap-2 px-7 py-3 rounded-full bg-aurora text-bg font-semibold text-sm hover:shadow-glow transition-shadow"
          >
            View LinkedIn Post <FiExternalLink />
          </a>
        </motion.div>
      ))}
    </section>
  )
}
