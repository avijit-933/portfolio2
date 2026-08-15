import { motion } from 'framer-motion'

export default function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6 }}
      className="mb-14 text-center max-w-2xl mx-auto"
    >
      {eyebrow && <p className="font-mono text-xs tracking-[0.25em] text-primary mb-3">{eyebrow}</p>}
      <h2 className="font-display text-3xl sm:text-4xl font-bold">{title}</h2>
      {subtitle && <p className="mt-4 opacity-70">{subtitle}</p>}
    </motion.div>
  )
}
