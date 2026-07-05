import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { login } from '../utils/auth'

export default function AdminLogin() {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from?.pathname || '/admin/dashboard'
  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    if (login(password)) { navigate(from, { replace: true }) }
    else { setError('密码错误') }
  }
  return (
    <>
      <Helmet><title>管理员登录 | Personal Site</title></Helmet>
      <div className="page-container min-h-[60vh] flex items-center justify-center">
        <div className="w-full max-w-sm card p-6">
          <div className="flex items-center gap-2 mb-6">
            <svg className="w-5 h-5 text-accent-500" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 2a6 6 0 00-6 6c0 1.887-.454 3.665-1.257 5.234a.75.75 0 00.515 1.076 32.91 32.91 0 003.256.508 3.5 3.5 0 006.972 0 32.903 32.903 0 003.256-.508.75.75 0 00.515-1.076A11.448 11.448 0 0116 8a6 6 0 00-6-6z" clipRule="evenodd" />
            </svg>
            <h1 className="text-lg font-semibold text-gray-900 dark:text-gray-100">管理员登录</h1>
          </div>
          <form onSubmit={handleSubmit}>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="请输入密码" autoFocus
              className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-accent-500/50 focus:border-accent-500 mb-3" />
            {error && <p className="text-red-500 text-sm mb-3">{error}</p>}
            <button type="submit" className="w-full px-4 py-2 rounded-lg bg-accent-500 hover:bg-accent-600 text-white text-sm font-medium transition-colors">登录</button>
          </form>
        </div>
      </div>
    </>
  )
}
