import { Helmet } from 'react-helmet-async'
import ArticleCard from '../components/ArticleCard'
import { getArticles } from '../data/store'

export default function Articles() {
  const articles = getArticles().sort((a, b) => new Date(b.date) - new Date(a.date))
  return (
    <>
      <Helmet><title>文章 | Personal Site</title></Helmet>
      <div className="page-container">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-gray-100 mb-8">所有文章</h1>
        {articles.length > 0 ? (
          <div className="space-y-4">{articles.map((article) => <ArticleCard key={article.id} article={article} />)}</div>
        ) : <p className="text-gray-500 dark:text-gray-400">还没有文章。</p>}
      </div>
    </>
  )
}
