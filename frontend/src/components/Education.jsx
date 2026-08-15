import { motion } from 'framer-motion'
import { FiAward } from 'react-icons/fi'
import data from '../data/portfolio.json'
import SectionHeading from './SectionHeading'

export default function Education() {
  return (
    <section id="education" className="relative py-28 px-6 max-w-7xl mx-auto">
      <SectionHeading eyebrow="EDUCATION" title="Academic journey" />
      <div className="grid md:grid-cols-3 gap-6">
        {data.education.map((e, i) => (
          <motion.div
            key={e.degree}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="glass rounded-3xl p-7 hover:shadow-glow transition-shadow"
          >
            <div className="w-12 h-12 rounded-2xl bg-aurora flex items-center justify-center mb-5 text-bg">
              <FiAward size={22} />
            </div>
            <h3 className="font-display font-semibold text-lg">{e.degree}</h3>
            <p className="text-sm opacity-70 mt-1">{e.institute}</p>
            <div className="mt-4 flex items-center justify-between text-sm">
              <span className="font-mono text-accent">{e.detail}</span>
              <span className="opacity-60">{e.year}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
