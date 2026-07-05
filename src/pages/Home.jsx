import { Helmet } from 'react-helmet-async'
import HeroAnimation from '../components/HeroAnimation'
import ArticleCard from '../components/ArticleCard'
import { getArticles } from '../data/store'

export default function Home() {
  const articles = getArticles().sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5)
  return (
    <>
      <Helmet><title>Home | Personal Site</title></Helmet>
      <section className="relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-8">
          <div className="flex flex-col items-center text-center">
            <HeroAnimation />
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4">Hi, I'm a Developer</h1>
            <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 max-w-xl leading-relaxed">热爱编程与技术分享。关注前端工程、AI 应用和高效开发实践。</p>
          </div>
        </div>
      </section>
      <section className="page-container pt-0">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">最新文章</h2>
          <a href="/articles" className="text-sm font-medium text-accent-600 dark:text-accent-400 hover:text-accent-700 dark:hover:text-accent-300 transition-colors">查看全部 &rarr;</a>
        </div>
        <div className="space-y-4">
          {articles.map((article) => <ArticleCard key={article.id} article={article} />)}
        </div>
      </section>
    </>
  )
}
