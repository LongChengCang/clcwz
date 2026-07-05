const ARTICLES_KEY = 'personal_site_articles'
const PROJECTS_KEY = 'personal_site_projects'
const THEME_KEY = 'personal_site_theme'

const DEFAULT_ARTICLES = [
  {
    id: '1',
    title: '用 AI 提升开发效率的 5 个实践',
    date: '2026-06-20',
    summary: '分享在日常开发中如何借助 AI 工具加速编码、调试和文档编写，以及需要注意的陷阱。',
    content: '## 前言\n\n过去一年，AI 编程辅助工具取得了飞跃式发展。本文分享我在实际项目中总结的 5 个高效实践。\n\n## 1. 用 AI 做代码审查\n\n将代码粘贴给 AI，让它从安全性、性能、可维护性等角度给出建议，往往能发现肉眼忽略的问题。\n\n## 2. 自动化测试生成\n\n编写单元测试是最耗时的工作之一。让 AI 根据函数签名和注释生成测试用例，然后人工核对，能节省大量时间。\n\n## 3. 文档与注释\n\nAI 擅长将代码逻辑转化为自然语言描述。写完功能后，让 AI 生成 JSDoc 注释或 README 文档片段。\n\n## 4. 原型快速验证\n\n在不确定技术方案时，让 AI 快速生成原型代码来验证可行性，比从头写起快得多。\n\n## 5. 警惕过度依赖\n\nAI 生成的代码可能有隐藏 bug、安全漏洞或过时的 API 用法。始终要理解每一行代码的作用。\n\n> **总结：** AI 是强大的辅助工具，但不应该替代工程师的判断力。',
    tags: ['AI', '开发效率', '最佳实践'],
  },
  {
    id: '2',
    title: 'React 状态管理：从 useState 到 Jotai',
    date: '2026-06-10',
    summary: '梳理 React 状态管理的演进路线，对比各种方案的适用场景，帮助你做出合理的技术选型。',
    content: '## 为什么需要状态管理\n\nReact 组件树的数据流动天然是单向的。当多个组件需要共享同一个状态时，就需要提"状态管理"方案。\n\n## useState + 提升\n\n最简单的方案：将状态提升到共同的父组件，通过 props 下发。适用于层级不深的场景。\n\n## useReducer\n\n当状态逻辑复杂时，useReducer 比 useState 更清晰。适合表单、多步骤流程等场景。\n\n## Context + 组合\n\nReact Context 可以避免 props drilling，但不适合高频更新的状态，因为所有消费者都会重渲染。\n\n## 原子化状态管理（Jotai）\n\nJotai 采用原子模型，每个状态是一个独立原子，组件只订阅它依赖的原子，更新时只重渲染相关组件。\n\n\`\`\`jsx\nimport { atom, useAtom } from \'jotai\'\n\nconst countAtom = atom(0)\n\nfunction Counter() {\n  const [count, setCount] = useAtom(countAtom)\n  return <button onClick={() => setCount(c => c + 1)}>{count}</button>\n}\n\`\`\`\n\n## 选型建议\n\n| 场景 | 推荐方案 |\n|------|---------|\n| 简单状态 | useState |\n| 复杂逻辑 | useReducer |\n| 全局低频 | Context |\n| 全局高频 | Jotai / Zustand |',
    tags: ['React', '状态管理', 'Jotai'],
  },
  {
    id: '3',
    title: 'Tailwind CSS 实战技巧',
    date: '2026-05-28',
    summary: '从项目实战中整理出的 Tailwind CSS 使用技巧，包括响应式设计、暗色模式、性能优化等。',
    content: '## 响应式设计\n\nTailwind 的断点系统直观易用：\n\n- \`sm\`: 640px\n- \`md\`: 768px\n- \`lg\`: 1024px\n- \`xl\`: 1280px\n\n示例：\n\n\`\`\`html\n<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">\n  ...\n</div>\n\`\`\`\n\n## 暗色模式\n\n启用 \`darkMode: \'class\'\` 后，用 \`dark:\` 前缀为暗色模式单独设置样式：\n\n\`\`\`html\n<div class="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100">\n\`\`\`\n\n## 性能优化\n\n使用 JIT 模式（Tailwind v3 默认），只生成用到的样式类，生产构建自动清除未使用的 CSS。',
    tags: ['CSS', 'Tailwind', '前端'],
  },
  {
    id: '4',
    title: '从零搭建个人博客系统',
    date: '2026-05-15',
    summary: '记录我从决定搭建个人博客到最终上线的全过程，包括技术选型、架构设计和部署经验。',
    content: '## 技术选型\n\n- **前端框架：** React + Vite\n- **样式：** Tailwind CSS\n- **内容管理：** Markdown + localStorage（后续迁移到数据库）\n- **部署：** Vercel / Cloudflare Pages\n\n## 架构设计\n\n采用单页应用架构，通过 React Router 管理路由。数据层与展示层分离，方便后续替换为真实后端。\n\n## 内容管理\n\n初期使用 localStorage 存储文章数据，编辑器支持 Markdown 实时预览。后续可以接入 CMS 或数据库。\n\n## 部署经验\n\nVite 打包后部署到 Vercel，自动识别框架配置，几乎零配置即可上线。',
    tags: ['博客', 'React', 'Vite'],
  },
  {
    id: '5',
    title: '理解 TypeScript 装饰器',
    date: '2026-05-01',
    summary: '深入浅出地讲解 TypeScript 装饰器的工作原理、使用场景和注意事项，附带清晰示例。',
    content: '## 什么是装饰器\n\n装饰器是一种特殊类型的声明，可以附加到类、方法、属性或参数上，用于修改它们的行为。\n\n## 类装饰器\n\n\`\`\`typescript\nfunction Logger(target: Function) {\n  console.log(\`Class \${target.name} is created\`)\n}\n\n@Logger\nclass MyClass {}\n\`\`\`\n\n## 方法装饰器\n\n方法装饰器接收三个参数：目标原型、方法名、属性描述符。\n\n## 注意事项\n\n- 装饰器是实验性特性，需要在 tsconfig 中启用 \`experimentalDecorators\`\n- 装饰器的执行顺序：从上到下，从外到内\n- 不同种类的装饰器优先级不同',
    tags: ['TypeScript', '装饰器', '进阶'],
  },
  {
    id: '6',
    title: '使用 Framer Motion 打造流畅动画',
    date: '2026-04-18',
    summary: 'Framer Motion 是 React 生态中最强大的动画库之一，本文介绍核心概念和实用模式。',
    content: '## 安装\n\n\`\`\`bash\nnpm install framer-motion\n\`\`\`\n\n## 基础用法\n\n\`\`\`jsx\nimport { motion } from \'framer-motion\'\n\n<motion.div\n  animate={{ x: 100 }}\n  transition={{ duration: 0.5 }}\n>\n  Hello\n</motion.div>\n\`\`\`\n\n## 入场动画\n\n使用 \`initial\` 和 \`animate\` 属性控制元素从什么状态到最终状态。\n\n## 手势交互\n\n\`whileHover\`、\`whileTap\`、\`whileDrag\` 等属性让交互反馈变得极其简单。\n\n## 布局动画\n\n\`layout\` 属性配合 \`AnimatePresence\` 可以实现元素增删的流畅过渡。',
    tags: ['React', '动画', 'Framer Motion'],
  },
  {
    id: '7',
    title: '深入理解 HTTP 缓存机制',
    date: '2026-04-05',
    summary: '详细讲解浏览器 HTTP 缓存的原理和相关头部的配置策略，帮助优化 Web 应用的加载性能。',
    content: '## 缓存的重要性\n\n合理利用 HTTP 缓存可以显著减少网络请求，加快页面加载速度，降低服务器负载。\n\n## 强缓存\n\n浏览器直接读取本地缓存，不发送请求到服务器。通过 \`Cache-Control\` 和 \`Expires\` 控制。\n\n\`\`\`\nCache-Control: max-age=3600\n\`\`\`\n\n## 协商缓存\n\n浏览器发送请求到服务器，由服务器判断资源是否更新。通过 \`Last-Modified\` / \`If-Modified-Since\` 和 \`ETag\` / \`If-None-Match\` 控制。\n\n## 最佳实践\n\n- 静态资源使用强缓存 + 文件名 hash\n- HTML 文件使用协商缓存或不缓存\n- API 响应根据数据更新频率设置合适的 max-age',
    tags: ['HTTP', '缓存', '性能优化'],
  },
]

const DEFAULT_PROJECTS = [
  {
    id: '1',
    name: '文本摘要工具',
    description: '基于 AI 的文本摘要生成器，支持长文章一键提炼核心要点。',
    emoji: '\uD83D\uDCDD',
    url: 'https://example.com/summarizer',
  },
  {
    id: '2',
    name: '代码审查助手',
    description: '自动审查 Pull Request 中的代码质量、安全漏洞和性能问题。',
    emoji: '\uD83D\uDD0D',
    url: 'https://example.com/code-review',
  },
  {
    id: '3',
    name: 'AI 图片生成器',
    description: '根据文字描述生成高质量图片，支持多种风格和分辨率。',
    emoji: '\uD83C\uDFA8',
    url: 'https://example.com/ai-image',
  },
  {
    id: '4',
    name: 'Markdown 转幻灯片',
    description: '将 Markdown 文档一键转换为精美的演示幻灯片。',
    emoji: '\uD83D\uDCCA',
    url: 'https://example.com/md2slides',
  },
  {
    id: '5',
    name: '智能标签管理器',
    description: '用 AI 自动分类和打标签，管理你的书签、笔记和文档。',
    emoji: '\uD83C\uDFF7\uFE0F',
    url: 'https://example.com/tag-manager',
  },
  {
    id: '6',
    name: '对话式数据分析',
    description: '用自然语言查询你的数据，AI 自动生成图表和洞察报告。',
    emoji: '\uD83D\uDCC8',
    url: 'https://example.com/data-chat',
  },
]

function loadItems(key, defaults) {
  try {
    const raw = localStorage.getItem(key)
    if (raw) return JSON.parse(raw)
  } catch {}
  return defaults
}

function saveItems(key, items) {
  localStorage.setItem(key, JSON.stringify(items))
}

export function getArticles() {
  return loadItems(ARTICLES_KEY, DEFAULT_ARTICLES)
}

export function getArticleById(id) {
  const articles = getArticles()
  return articles.find((a) => a.id === id) || null
}

export function saveArticle(article) {
  const articles = getArticles()
  const idx = articles.findIndex((a) => a.id === article.id)
  if (idx >= 0) {
    articles[idx] = article
  } else {
    articles.unshift(article)
  }
  saveItems(ARTICLES_KEY, articles)
  return article
}

export function deleteArticle(id) {
  const articles = getArticles().filter((a) => a.id !== id)
  saveItems(ARTICLES_KEY, articles)
}

export function getProjects() {
  return loadItems(PROJECTS_KEY, DEFAULT_PROJECTS)
}

export function getTheme() {
  return localStorage.getItem(THEME_KEY) || 'light'
}

export function setTheme(theme) {
  localStorage.setItem(THEME_KEY, theme)
}

export function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 6)
}

export { ARTICLES_KEY, PROJECTS_KEY, THEME_KEY }
