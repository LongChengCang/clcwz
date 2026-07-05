import { Routes, Route } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Articles from './pages/Articles'
import ArticleDetail from './pages/ArticleDetail'
import Projects from './pages/Projects'
import About from './pages/About'
import AdminLogin from './pages/AdminLogin'
import AdminDashboard from './pages/AdminDashboard'
import ArticleEditor from './pages/ArticleEditor'
import { getTheme } from './data/store'

export default function App() {
  useEffect(() => {
    const theme = getTheme()
    if (theme === 'dark') {
      document.documentElement.classList.add('dark')
    }
  }, [])

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/articles" element={<Articles />} />
          <Route path="/article/:id" element={<ArticleDetail />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/about" element={<About />} />
          <Route path="/admin" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/article/new" element={<ArticleEditor />} />
          <Route path="/admin/article/edit/:id" element={<ArticleEditor />} />
          <Route path="*" element={
            <div className="page-container text-center">
              <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-2">404</h1>
              <p className="text-gray-500 dark:text-gray-400">页面不存在</p>
            </div>
          } />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
