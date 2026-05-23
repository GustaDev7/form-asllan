import { useState } from 'react'

export default function FormField({ question, questionNumber, value, onChange }) {
  const [isFocused, setIsFocused] = useState(false)
  const isFilled = value.trim().length > 0
  const isShortAnswer = question.type === 'short'

  return (
    <div className="pb-8 border-b border-brand-dark/10 last:border-0">
      <div className="flex items-start gap-4">
        <span className="w-6 h-6 rounded-full bg-brand-gold text-brand-dark text-xs font-semibold flex items-center justify-center flex-shrink-0 mt-1">
          {questionNumber}
        </span>

        <div className="flex-1">
          <label className="block mb-4">
            <h3 className="text-base font-medium text-brand-dark leading-relaxed">
              {question.label}
            </h3>
          </label>

          {isShortAnswer ? (
            <input
              type="text"
              value={value}
              onChange={(e) => onChange(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              placeholder="Digite aqui..."
              className="w-full px-3 py-2 border border-brand-dark/20 rounded-md bg-white focus:outline-none focus:ring-1 focus:ring-brand-gold focus:border-brand-gold text-sm transition-all"
            />
          ) : (
            <textarea
              value={value}
              onChange={(e) => onChange(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              placeholder="Digite aqui..."
              rows={3}
              className="w-full px-3 py-2 border border-brand-dark/20 rounded-md bg-white focus:outline-none focus:ring-1 focus:ring-brand-gold focus:border-brand-gold text-sm resize-none transition-all"
            />
          )}
        </div>
      </div>
    </div>
  )
}
