import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

export default function RuleText({ text }) {
  return (
    <div className="rule-text">
      <Markdown remarkPlugins={[remarkGfm]}>{text}</Markdown>
    </div>
  )
}
