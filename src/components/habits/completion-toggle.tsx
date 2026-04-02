'use client'

import { useState } from 'react'
import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'

interface CompletionToggleProps {
  habitId: string
  isCompleted: boolean
  color: string
  onToggle: (habitId: string) => Promise<void>
}

export function CompletionToggle({ habitId, isCompleted, color, onToggle }: CompletionToggleProps) {
  const [loading, setLoading] = useState(false)

  const handleToggle = async () => {
    setLoading(true)
    try {
      await onToggle(habitId)
    } finally {
      setLoading(false)
    }
  }

  return (
    <button
      onClick={handleToggle}
      disabled={loading}
      className={cn(
        'w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all duration-200 flex-shrink-0',
        isCompleted
          ? 'border-transparent text-primary-foreground scale-110 shadow-[0_0_0_4px_hsl(var(--primary)/0.18)]'
          : 'border-ghost bg-card hover:border-muted-foreground/40',
        loading && 'opacity-50 cursor-not-allowed'
      )}
      style={isCompleted ? { backgroundColor: color } : {}}
      aria-label={isCompleted ? 'Marcar incompleto' : 'Marcar completo'}
    >
      {isCompleted && <Check className="w-4 h-4" />}
    </button>
  )
}
