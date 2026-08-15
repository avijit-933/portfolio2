import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import data from '../data/portfolio.json'

export default function Footer() {
  return (
    <footer className="relative py-10 px-6 border-t border-white/10">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm opacity-60">
          © {new Date().getFullYear()} {data.profile.name}. Built with React, Three.js & FastAPI.
        </p>
        <div className="flex gap-3">
          <a href={data.profile.linkedin} target="_blank" rel="noreferrer" className="opacity-70 hover:opacity-100 hover:text-primary transition">
            <FiLinkedin />
          </a>
          <a href={data.profile.github} target="_blank" rel="noreferrer" className="opacity-70 hover:opacity-100 hover:text-primary transition">
            <FiGithub />
          </a>
          <a href={`mailto:${data.profile.email}`} className="opacity-70 hover:opacity-100 hover:text-primary transition">
            <FiMail />
          </a>
        </div>
      </div>
    </footer>
  )
}
