import { useState } from 'react'
import { Copy, Check } from 'lucide-react'

export default function CopyButton({ getText, label = 'Copy result' }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    const text = typeof getText === 'function' ? getText() : getText
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      // Fallback for environments without clipboard permission
      const el = document.createElement('textarea')
      el.value = text
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      document.body.removeChild(el)
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <button onClick={handleCopy} className="btn-secondary !py-2 !px-3.5 text-xs">
      {copied ? <Check size={14} className="text-mint" /> : <Copy size={14} />}
      {copied ? 'Copied!' : label}
    </button>
  )
}
