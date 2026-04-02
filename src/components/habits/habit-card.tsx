'use client'

import Link from 'next/link'
import { Flame, Archive, Pencil } from 'lucide-react'
import { CompletionToggle } from './completion-toggle'
import type { Habit } from '@/lib/types'

interface HabitCardProps {
  habit: Habit
  isCompleted: boolean
  currentStreak: number
  onToggle: (habitId: string) => Promise<void>
  onArchive?: (habitId: string) => Promise<void>
}

const ICONS: Record<string, string> = {
  check: '✅', water: '💧', exercise: '🏃', book: '📚',
  meditation: '🧘', sleep: '😴', diet: '🥗', journal: '📝',
}

export function HabitCard({ habit, isCompleted, currentStreak, onToggle, onArchive }: HabitCardProps) {
  const icon = ICONS[habit.icon] || '✅'

  return (
    <div
      className="bg-card rounded-xl p-4 flex items-center gap-4 transition-shadow border-0 hover:shadow-ambient"
      style={{ borderLeft: `4px solid ${habit.color}` }}
    >
      <span className="text-2xl flex-shrink-0">{icon}</span>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <h3 className={`font-semibold font-heading text-foreground truncate ${isCompleted ? 'line-through text-muted-foreground' : ''}`}>
            {habit.name}
          </h3>
        </div>
        {habit.description && (
          <p className="text-sm text-muted-foreground truncate mt-0.5">{habit.description}</p>
        )}
        {currentStreak > 0 && (
          <div className="flex items-center gap-1 mt-1">
            <Flame className="w-3.5 h-3.5 text-orange-500" />
            <span className="text-xs text-orange-600 font-medium">{currentStreak} días</span>
          </div>
        )}
      </div>

      <div className="flex items-center gap-2 flex-shrink-0">
        <Link
          href={`/habits/${habit.id}/edit`}
          className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
        >
          <Pencil className="w-4 h-4" />
        </Link>
        {onArchive && (
          <button
            onClick={() => onArchive(habit.id)}
            className="p-1.5 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
          >
            <Archive className="w-4 h-4" />
          </button>
        )}
        <CompletionToggle
          habitId={habit.id}
          isCompleted={isCompleted}
          color={habit.color}
          onToggle={onToggle}
        />
      </div>
    </div>
  )
}
