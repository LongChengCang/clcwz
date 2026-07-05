import { useParams, Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import Markdown from 'react-markdown'
import { getArticleById } from '../data/store'

export default function ArticleDetail() {
  const { id } = useParams()
  const article = getArticleById(id)
  if (!article) {
    return (
      <div className="page-container text-center">
        <p className="text-gray-500 dark:text-gray-400 mb-4">文章不存在</p>
        <Link to="/articles" className="text-accent-600 dark:text-accent-400 hover:underline">&larr; 返回文章列表</Link>
      </div>
    )
  }
  return (
    <>
      <Helmet><title>{article.title} | Personal Site</title></Helmet>
      <article className="page-container">
        <div className="mb-8">
          <Link to="/articles" className="inline-flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 mb-4 transition-colors">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" /></svg>
            返回列表
          </Link>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-gray-100 mb-3">{article.title}</h1>
          <div className="flex flex-wrap items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-4">
            <time dateTime={article.date}>{article.date}</time>
            <span className="w-1 h-1 rounded-full bg-gray-300 dark:bg-gray-600" />
            {article.tags?.map((tag) => (
              <span key={tag} className="px-2 py-0.5 rounded-md bg-accent-50 dark:bg-accent-950 text-accent-600 dark:text-accent-400 text-xs font-medium">{tag}</span>
            ))}
          </div>
        </div>
        <div className="prose prose-gray dark:prose-invert max-w-none prose-headings:text-gray-900 dark:prose-headings:text-gray-100 prose-a:text-accent-600 dark:prose-a:text-accent-400 prose-code:before:content-none prose-code:after:content-none prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded-md prose-code:bg-gray-100 dark:prose-code:bg-gray-800 prose-code:text-sm">
          <Markdown>{article.content}</Markdown>
        </div>
      </article>
    </>
  )
}
