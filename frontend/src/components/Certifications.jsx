import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiAward, FiX, FiExternalLink, FiFileText } from 'react-icons/fi'
import data from '../data/portfolio.json'
import SectionHeading from './SectionHeading'
import { issuerEmoji } from '../utils/emoji'

function isPdf(url) {
  return typeof url === 'string' && url.toLowerCase().endsWith('.pdf')
}

function CertificatePreview({ cert }) {
  const [imgFailed, setImgFailed] = useState(false)
  const url = cert.certificateUrl

  // No URL set yet, or the image failed to load, or it's a PDF (browsers can't
  // thumbnail a PDF in an <img> tag) -> show a clickable fallback card instead
  // of leaving the space blank.
  if (!url || imgFailed || isPdf(url)) {
    return (
      <a
        href={url || undefined}
        target="_blank"
        rel="noreferrer"
        className={`w-full aspect-[4/3] rounded-2xl bg-aurora/20 border border-white/10 flex flex-col items-center justify-center gap-3 mb-6 ${url ? 'hover:border-primary/50 transition-colors' : 'pointer-events-none'}`}
      >
        {isPdf(url) ? <FiFileText size={40} className="text-primary" /> : <FiAward size={40} className="text-primary" />}
        <span className="text-xs opacity-70 px-4 text-center">
          {url ? (isPdf(url) ? 'Click to open certificate PDF' : 'Certificate image not found — add it in public/certificates') : 'No certificate file added yet'}
        </span>
      </a>
    )
  }

  return (
    <a href={url} target="_blank" rel="noreferrer" className="block w-full aspect-[4/3] rounded-2xl bg-aurora/20 border border-white/10 overflow-hidden mb-6">
      <img
        src={url}
        alt={`${cert.name} certificate`}
        className="w-full h-full object-cover"
        onError={() => setImgFailed(true)}
      />
    </a>
  )
}

export default function Certifications() {
  const [active, setActive] = useState(null)

  return (
    <section id="certifications" className="relative py-28 px-6 max-w-7xl mx-auto">
      <SectionHeading eyebrow="CERTIFICATIONS" title="Verified learning" />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.certifications.map((c, i) => (
          <motion.button
            key={c.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: (i % 6) * 0.06 }}
            onClick={() => setActive(c)}
            className="text-left glass rounded-3xl p-6 hover:shadow-glow hover:-translate-y-1 transition-all"
          >
            <div className="w-10 h-10 rounded-xl bg-aurora flex items-center justify-center text-bg mb-4 text-base">
              {issuerEmoji(c.issuer)}
            </div>
            <h3 className="font-display font-semibold text-sm leading-snug">{c.name}</h3>
            <p className="text-xs opacity-60 mt-2">{issuerEmoji(c.issuer)} {c.issuer}</p>
            <p className="text-xs font-mono text-accent mt-3">{c.date}</p>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-6"
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="glass rounded-3xl max-w-lg w-full p-8 relative"
            >
              <button
                onClick={() => setActive(null)}
                className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20"
              >
                <FiX />
              </button>
              <CertificatePreview key={active.name} cert={active} />
              <h3 className="font-display text-xl font-bold">{active.name}</h3>
              <p className="opacity-70 mt-1">{active.issuer}</p>
              <div className="mt-4 space-y-1.5 text-sm">
                <p><span className="opacity-60">Issue Date:</span> {active.date}</p>
                <p><span className="opacity-60">Credential ID:</span> <span className="font-mono">{active.credentialId}</span></p>
              </div>
              <a
                href={active.credentialUrl || active.certificateUrl || '#'}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-aurora text-bg font-semibold text-sm"
              >
                <FiExternalLink /> View Credential
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
