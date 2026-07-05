import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { getArticles, deleteArticle } from '../data/store'
import { logout, isLoggedIn } from '../utils/auth'

export default function AdminDashboard() {
  const [articles, setArticles] = useState([])
  const [confirmId, setConfirmId] = useState(null)
  const navigate = useNavigate()
  useEffect(() => {
    if (!isLoggedIn()) { navigate('/admin', { replace: true }); return }
    setArticles(getArticles().sort((a, b) => new Date(b.date) - new Date(a.date)))
  }, [navigate])
  const handleDelete = (id) => { deleteArticle(id); setArticles((prev) => prev.filter((a) => a.id !== id)); setConfirmId(null) }
  const handleLogout = () => { logout(); navigate('/admin', { replace: true }) }
  return (
    <>
      <Helmet><title>文章管理 | Personal Site</title></Helmet>
      <div className="page-container">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-gray-100">文章管理</h1>
          <div className="flex items-center gap-2">
            <Link to="/admin/article/new" className="px-4 py-2 rounded-lg bg-accent-500 hover:bg-accent-600 text-white text-sm font-medium transition-colors">新建文章</Link>
            <button onClick={handleLogout} className="px-3 py-2 rounded-lg text-sm font-medium text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">退出</button>
          </div>
        </div>
        {articles.length === 0 ? <p className="text-gray-500 dark:text-gray-400">暂无文章</p> : (
          <div className="space-y-3">
            {articles.map((article) => (
              <div key={article.id} className="card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-gray-900 dark:text-gray-100 truncate">{article.title}</h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{article.date}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Link to={`/admin/article/edit/${article.id}`} className="px-3 py-1.5 rounded-lg text-sm font-medium text-accent-600 dark:text-accent-400 hover:bg-accent-50 dark:hover:bg-accent-950 transition-colors">编辑</Link>
                  {confirmId === article.id ? (
                    <div className="flex items-center gap-1">
                      <button onClick={() => handleDelete(article.id)} className="px-3 py-1.5 rounded-lg text-sm font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-950 transition-colors">确认删除</button>
                      <button onClick={() => setConfirmId(null)} className="px-3 py-1.5 rounded-lg text-sm font-medium text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">取消</button>
                    </div>
                  ) : (
                    <button onClick={() => setConfirmId(article.id)} className="px-3 py-1.5 rounded-lg text-sm font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-950 transition-colors">删除</button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  )
}
