import { motion } from 'framer-motion'
import { projectEmoji } from '../utils/emoji'

const GRADIENTS = [
  ['#00E5FF', '#7B61FF'],
  ['#7B61FF', '#00FFB3'],
  ['#00FFB3', '#00E5FF'],
]

export default function ProjectArt({ project, index }) {
  // Use project photo/image if available
  const imageUrl = project.photo || project.imageUrl

  if (imageUrl) {
    return (
      <div className="relative rounded-2xl overflow-hidden border border-white/10 aspect-video group">
        <img
          src={imageUrl}
          alt={project.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

        {/* Project name */}
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <span className="font-display text-lg sm:text-xl font-bold text-white">
            {project.name}
          </span>
        </div>
      </div>
    )
  }

  // Fallback generative artwork when no photo is available
  const [c1, c2] = GRADIENTS[index % GRADIENTS.length]
  const gradId = `proj-grad-${index}`

  return (
    <div className="relative rounded-2xl overflow-hidden border border-white/10 aspect-video bg-bg/40">
      <svg
        viewBox="0 0 400 260"
        className="absolute inset-0 w-full h-full"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient
            id={gradId}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor={c1} stopOpacity="0.55" />
            <stop offset="100%" stopColor={c2} stopOpacity="0.15" />
          </linearGradient>
        </defs>

        <motion.circle
          cx="90"
          cy="80"
          r="90"
          fill={`url(#${gradId})`}
          animate={{
            cx: [90, 110, 90],
            cy: [80, 60, 80],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        <motion.circle
          cx="330"
          cy="200"
          r="110"
          fill={`url(#${gradId})`}
          opacity="0.5"
          animate={{
            cx: [330, 300, 330],
            cy: [200, 220, 200],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        {/* Horizontal grid */}
        {Array.from({ length: 6 }).map((_, i) => (
          <line
            key={i}
            x1={0}
            y1={(i + 1) * 37}
            x2={400}
            y2={(i + 1) * 37}
            stroke="#ffffff"
            strokeOpacity="0.04"
            strokeWidth="1"
          />
        ))}

        {/* Vertical grid */}
        {Array.from({ length: 9 }).map((_, i) => (
          <line
            key={`v${i}`}
            x1={(i + 1) * 40}
            y1={0}
            x2={(i + 1) * 40}
            y2={260}
            stroke="#ffffff"
            strokeOpacity="0.04"
            strokeWidth="1"
          />
        ))}

        {/* Floating nodes */}
        {[
          [60, 190],
          [340, 60],
          [200, 40],
          [250, 210],
          [40, 40],
        ].map(([x, y], i) => (
          <motion.circle
            key={i}
            cx={x}
            cy={y}
            r="3"
            fill={c1}
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{
              duration: 2.4 + i * 0.4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </svg>

      <div className="relative z-10 w-full h-full flex flex-col items-center justify-center gap-3">
        <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center shadow-glow text-2xl">
          {projectEmoji(project.name)}
        </div>

        <span className="font-display text-lg sm:text-xl font-bold text-gradient text-center px-6">
          {project.name}
        </span>
      </div>
    </div>
  )
}