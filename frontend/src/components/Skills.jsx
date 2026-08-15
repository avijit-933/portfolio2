import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FiCode, FiCpu, FiBarChart2, FiGlobe, FiTool,
} from 'react-icons/fi'
import data from '../data/portfolio.json'
import SectionHeading from './SectionHeading'

const CATEGORY_META = {
  Programming: { icon: FiCode, color: '#00E5FF' },
  'AI & Machine Learning': { icon: FiCpu, color: '#7B61FF' },
  'Data Science': { icon: FiBarChart2, color: '#00FFB3' },
  'Web Development': { icon: FiGlobe, color: '#00E5FF' },
  Tools: { icon: FiTool, color: '#7B61FF' },
}

// Deterministic proficiency so the visual feels intentional, not random.
const LEVELS = {
  Python: 92, Java: 70, JavaScript: 85, C: 65,
  'Machine Learning': 88, 'Deep Learning': 82, 'Computer Vision': 85, NLP: 78, RAG: 84,
  NumPy: 88, Pandas: 88, Matplotlib: 80, 'Scikit-Learn': 82,
  React: 86, HTML: 90, CSS: 85, 'Tailwind CSS': 90, FastAPI: 80,
  Git: 85, GitHub: 88, 'VS Code': 92, Docker: 65, MySQL: 78,
}

const categories = Object.keys(data.skills)

export default function Skills() {
  const [active, setActive] = useState(categories[0])
  const meta = CATEGORY_META[active] || { icon: FiCode, color: '#00E5FF' }
  const Icon = meta.icon

  return (
    <section id="skills" className="relative py-24 sm:py-28 px-6 max-w-7xl mx-auto">
      <SectionHeading eyebrow="SKILLS" title="Toolkit" subtitle="Technologies I use to design, train, and ship AI systems." />

      {/* Category tabs */}
      <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10">
        {categories.map((cat) => {
          const CatIcon = (CATEGORY_META[cat] || {}).icon || FiCode
          const isActive = cat === active
          return (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`relative inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                isActive ? 'text-bg' : 'glass hover:text-primary'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="skill-tab-bg"
                  className="absolute inset-0 rounded-full bg-aurora"
                  transition={{ type: 'spring', duration: 0.5 }}
                />
              )}
              <span className="relative flex items-center gap-2">
                <CatIcon size={14} /> {cat}
              </span>
            </button>
          )
        })}
      </div>

      {/* Active category: orbiting icon grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.35 }}
          className="glass rounded-[2rem] p-6 sm:p-10"
        >
          <div className="flex items-center gap-3 mb-8">
            <div
              className="w-11 h-11 rounded-2xl flex items-center justify-center"
              style={{ background: `${meta.color}22`, color: meta.color }}
            >
              <Icon size={20} />
            </div>
            <h3 className="font-display text-lg sm:text-xl font-semibold">{active}</h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
            {data.skills[active].map((skill, i) => {
              const level = LEVELS[skill] || 75
              return (
                <motion.div
                  key={skill}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  whileHover={{ y: -4 }}
                  className="relative rounded-2xl bg-white/5 border border-white/10 p-5 flex flex-col items-center text-center gap-3 hover:border-primary/40 hover:shadow-glow transition-all"
                >
                  {/* radial proficiency ring */}
                  <div className="relative w-16 h-16">
                    <svg viewBox="0 0 64 64" className="w-16 h-16 -rotate-90">
                      <circle cx="32" cy="32" r="27" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="5" />
                      <motion.circle
                        cx="32" cy="32" r="27" fill="none"
                        stroke={meta.color} strokeWidth="5" strokeLinecap="round"
                        strokeDasharray={2 * Math.PI * 27}
                        initial={{ strokeDashoffset: 2 * Math.PI * 27 }}
                        whileInView={{ strokeDashoffset: 2 * Math.PI * 27 * (1 - level / 100) }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, delay: i * 0.06, ease: 'easeOut' }}
                      />
                    </svg>
                    <span className="absolute inset-0 flex items-center justify-center text-xs font-mono font-semibold">
                      {level}%
                    </span>
                  </div>
                  <span className="text-sm font-medium">{skill}</span>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  )
}
