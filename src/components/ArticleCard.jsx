import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function ArticleCard({ article }) {
  return (
    <motion.article initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.35 }}>
      <Link to={`/article/${article.id}`}
        className="block p-5 sm:p-6 card hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
        <div className="flex flex-wrap items-center gap-2 mb-2 text-xs text-gray-500 dark:text-gray-400">
          <time dateTime={article.date}>{article.date}</time>
          <span className="w-1 h-1 rounded-full bg-gray-300 dark:bg-gray-600" />
          {article.tags?.map((tag) => (
            <span key={tag} className="px-2 py-0.5 rounded-md bg-accent-50 dark:bg-accent-950 text-accent-600 dark:text-accent-400 text-xs font-medium">{tag}</span>
          ))}
        </div>
        <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1.5">{article.title}</h2>
        <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed line-clamp-2">{article.summary}</p>
      </Link>
    </motion.article>
  )
}
