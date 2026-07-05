import { Helmet } from 'react-helmet-async'

const skills = ['React', 'TypeScript', 'Next.js', 'Vite', 'Tailwind CSS', 'Node.js', 'Python', 'PostgreSQL', 'Docker', 'Git', 'REST API', 'GraphQL', 'CI/CD', 'AWS']
const contacts = [
  { label: 'Email', value: 'hello@example.com', href: 'mailto:hello@example.com' },
  { label: 'GitHub', value: '@username', href: 'https://github.com/username' },
  { label: 'Twitter', value: '@username', href: 'https://twitter.com/username' },
]

export default function About() {
  return (
    <>
      <Helmet><title>关于 | Personal Site</title></Helmet>
      <div className="page-container">
        <div className="max-w-2xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-10">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-gradient-to-br from-accent-400 to-accent-600 flex items-center justify-center text-white text-3xl font-bold shrink-0 shadow-lg">D</div>
            <div className="text-center sm:text-left">
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">About Me</h1>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">全栈开发者，热衷于构建高质量的 Web 应用。擅长前端工程化、React 生态和 AI 应用开发。喜欢探索新技术，也注重代码的可维护性和工程实践。</p>
            </div>
          </div>
          <section className="mb-10">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">技能</h2>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span key={skill} className="px-3 py-1 rounded-lg text-sm font-medium bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300">{skill}</span>
              ))}
            </div>
          </section>
          <section>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">联系方式</h2>
            <div className="space-y-2">
              {contacts.map((item) => (
                <a key={item.label} href={item.href} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-accent-600 dark:hover:text-accent-400 transition-colors">
                  <span className="w-16 text-xs uppercase tracking-wider text-gray-400 dark:text-gray-500">{item.label}</span>
                  <span>{item.value}</span>
                </a>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  )
}
