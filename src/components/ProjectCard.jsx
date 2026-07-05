import { motion } from 'framer-motion'

export default function ProjectCard({ project }) {
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.35 }}
      whileHover={{ y: -6 }} className="card p-6 flex flex-col transition-shadow duration-200 hover:shadow-lg">
      <span className="text-3xl mb-4 block">{project.emoji}</span>
      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">{project.name}</h3>
      <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed flex-1 mb-4">{project.description}</p>
      <a href={project.url} target="_blank" rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-600 dark:text-accent-400 hover:text-accent-700 dark:hover:text-accent-300 transition-colors self-start">
        访问工具
        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
        </svg>
      </a>
    </motion.div>
  )
}
