import { motion } from 'framer-motion'
import { FiBriefcase, FiDownload, FiEye } from 'react-icons/fi'
import data from '../data/portfolio.json'
import SectionHeading from './SectionHeading'
import { techEmoji, internshipEmoji } from '../utils/emoji'

function OrgLogo({ intern }) {
  // Logo is set directly in code: add the org's logo image to
  // frontend/public/ (e.g. public/ocac-logo.png) and set logoUrl on that
  // internship in src/data/portfolio.json. Falls back to a briefcase icon.
  const logo = intern.logoUrl || null

  return (
    <div className="w-14 h-14 shrink-0 rounded-full bg-aurora flex items-center justify-center text-bg overflow-hidden">
      {logo ? (
        <img src={logo} alt={`${intern.organization} logo`} className="w-full h-full object-cover" />
      ) : (
        <FiBriefcase size={20} />
      )}
    </div>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 sm:py-28 px-6 max-w-5xl mx-auto">
      <SectionHeading eyebrow="INTERNSHIPS" title="Where I've applied AI in the real world" />

      <div className="relative pl-8 border-l-2 border-white/10">
        {data.internships.map((intern, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.15 }}
            className="relative mb-12 last:mb-0"
          >
            <span className="absolute -left-[41px] top-1 w-5 h-5 rounded-full bg-aurora shadow-glow" />
            <div className="glass rounded-3xl p-5 sm:p-7">
              <div className="flex items-start gap-4 flex-wrap justify-between">
                <div className="flex items-center gap-3">
                  <OrgLogo intern={intern} />
                  <div>
                    <h3 className="font-display font-semibold text-base sm:text-lg">
                      {internshipEmoji()} {intern.organization}
                    </h3>
                    <p className="text-sm font-mono opacity-60">{intern.duration}</p>
                  </div>
                </div>
                {intern.certificateUrl && (
                  <div className="flex gap-2">
                    <a
                      href={intern.certificateUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs rounded-full border border-white/15 hover:border-primary/60 transition-colors"
                    >
                      <FiEye /> View Certificate
                    </a>
                    <a
                      href={intern.certificateUrl}
                      download
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs rounded-full border border-white/15 hover:border-primary/60 transition-colors"
                    >
                      <FiDownload /> Download
                    </a>
                  </div>
                )}
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {intern.technologies.map((t) => (
                  <span key={t} className="text-xs font-mono px-3 py-1 rounded-full bg-white/5 border border-white/10">
                    {techEmoji(t)} {t}
                  </span>
                ))}
              </div>

              {intern.projects.length > 0 && (
                <div className="mt-6 grid sm:grid-cols-2 gap-4">
                  {intern.projects.map((p) => (
                    <div key={p.name} className="rounded-2xl bg-white/5 border border-white/10 p-4">
                      <p className="font-semibold text-sm">🚀 {p.name}</p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {p.features.map((f) => (
                          <span key={f} className="text-[11px] px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                            {f}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
