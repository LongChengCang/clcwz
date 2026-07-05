import Markdown from 'react-markdown'

export default function MarkdownEditor({ value, onChange }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 min-h-[400px]">
      <div className="flex flex-col">
        <label className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1.5 uppercase tracking-wider">Markdown 编辑</label>
        <textarea value={value} onChange={(e) => onChange(e.target.value)}
          className="flex-1 min-h-[360px] p-4 text-sm font-mono rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent-500/50 focus:border-accent-500 resize-y"
          placeholder="在此输入 Markdown 内容..." spellCheck={false} />
      </div>
      <div className="flex flex-col">
        <label className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1.5 uppercase tracking-wider">预览</label>
        <div className="flex-1 min-h-[360px] p-4 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 overflow-y-auto prose prose-sm dark:prose-invert max-w-none">
          {value ? <Markdown>{value}</Markdown> : <p className="text-gray-400 dark:text-gray-500 italic">预览区域</p>}
        </div>
      </div>
    </div>
  )
}
