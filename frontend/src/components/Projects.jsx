import { motion } from 'framer-motion'
import { FiExternalLink, FiGithub } from 'react-icons/fi'
import data from '../data/portfolio.json'
import SectionHeading from './SectionHeading'
import ProjectArt from './ProjectArt'

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 sm:py-28 px-6 max-w-7xl mx-auto">
      <SectionHeading eyebrow="PROJECTS" title="Selected work" subtitle="AI systems built end-to-end, from data to deployment." />

      <div className="space-y-6 sm:space-y-8">
        {data.projects.map((p, i) => (
          <motion.div
            key={p.name}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className="glass rounded-3xl p-5 sm:p-8 grid lg:grid-cols-[1fr_1.2fr] gap-6 sm:gap-8"
          >
            <div className="order-2 lg:order-1">
              <ProjectArt project={p} index={i} />
            </div>

            <div className="order-1 lg:order-2">
              <h3 className="font-display text-xl sm:text-2xl font-bold">{p.name}</h3>
              <p className="mt-3 text-sm sm:text-base opacity-75 leading-relaxed">{p.description}</p>

              <div className="mt-5 space-y-2">
                {Object.entries(p.stack).map(([group, items]) => (
                  <p key={group} className="text-sm">
                    <span className="opacity-60">{group}:</span>{' '}
                    <span className="font-mono text-accent">{items.join(', ')}</span>
                  </p>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {p.features.map((f) => (
                  <span key={f} className="text-xs px-3 py-1 rounded-full bg-white/5 border border-white/10">
                    {f}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={p.liveUrl || '#'}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-aurora text-bg text-sm font-semibold hover:shadow-glow transition-shadow"
                >
                  <FiExternalLink /> Live Demo
                </a>
                <a
                  href={p.codeUrl || data.profile.github}
                  target="_blank" rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/15 text-sm font-semibold hover:border-primary/60 transition-colors"
                >
                  <FiGithub /> Source Code
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
