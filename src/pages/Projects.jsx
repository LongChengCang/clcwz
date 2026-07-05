import { Helmet } from 'react-helmet-async'
import ProjectCard from '../components/ProjectCard'
import { getProjects } from '../data/store'

export default function Projects() {
  const projects = getProjects()
  return (
    <>
      <Helmet><title>AI 项目 | Personal Site</title></Helmet>
      <div className="page-container">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">AI 项目</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">一些有趣的 AI 小工具，欢迎使用。</p>
        {projects.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {projects.map((project) => <ProjectCard key={project.id} project={project} />)}
          </div>
        ) : <p className="text-gray-500 dark:text-gray-400">暂无项目。</p>}
      </div>
    </>
  )
}
