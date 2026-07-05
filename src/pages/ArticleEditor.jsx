import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import MarkdownEditor from '../components/MarkdownEditor'
import { getArticleById, saveArticle, generateId } from '../data/store'
import { isLoggedIn } from '../utils/auth'

const emptyForm = { title: '', date: new Date().toISOString().slice(0, 10), tags: '', content: '', summary: '' }

export default function ArticleEditor() {
  const { id } = useParams()
  const isEdit = Boolean(id)
  const navigate = useNavigate()
  const [form, setForm] = useState({ ...emptyForm })
  const [saving, setSaving] = useState(false)
  useEffect(() => {
    if (!isLoggedIn()) { navigate('/admin', { replace: true }); return }
    if (isEdit) {
      const article = getArticleById(id)
      if (article) { setForm({ title: article.title, date: article.date, tags: (article.tags || []).join(', '), content: article.content, summary: article.summary }) }
      else { navigate('/admin/dashboard', { replace: true }) }
    }
  }, [id, isEdit, navigate])
  const handleChange = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }))
  const handleSubmit = (e) => {
    e.preventDefault(); setSaving(true)
    const tags = form.tags.split(/[,，]/).map((t) => t.trim()).filter(Boolean)
    const article = { id: isEdit ? id : generateId(), title: form.title, date: form.date, tags, content: form.content, summary: form.summary }
    saveArticle(article)
    setTimeout(() => { setSaving(false); navigate('/admin/dashboard') }, 200)
  }
  return (
    <>
      <Helmet><title>{isEdit ? '编辑文章' : '新建文章'} | Personal Site</title></Helmet>
      <div className="page-container">
        <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">{isEdit ? '编辑文章' : '新建文章'}</h1>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">标题</label>
            <input type="text" value={form.title} onChange={handleChange('title')} required
              className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-accent-500/50 focus:border-accent-500" placeholder="文章标题" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">日期</label>
              <input type="date" value={form.date} onChange={handleChange('date')} required
                className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-accent-500/50 focus:border-accent-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">标签（逗号分隔）</label>
              <input type="text" value={form.tags} onChange={handleChange('tags')}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-accent-500/50 focus:border-accent-500" placeholder="React, TypeScript, 前端" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">摘要</label>
            <textarea value={form.summary} onChange={handleChange('summary')} rows={2}
              className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-accent-500/50 focus:border-accent-500 resize-none" placeholder="简短摘要..." />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">正文（Markdown）</label>
            <MarkdownEditor value={form.content} onChange={(val) => setForm((prev) => ({ ...prev, content: val }))} />
          </div>
          <div className="flex items-center gap-3 pt-2">
            <button type="submit" disabled={saving || !form.title}
              className="px-5 py-2 rounded-lg bg-accent-500 hover:bg-accent-600 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-medium transition-colors">
              {saving ? '保存中...' : isEdit ? '保存修改' : '发布文章'}
            </button>
            <button type="button" onClick={() => navigate('/admin/dashboard')}
              className="px-4 py-2 rounded-lg text-sm font-medium text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">取消</button>
          </div>
        </form>
      </div>
    </>
  )
}
