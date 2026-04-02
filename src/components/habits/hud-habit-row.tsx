'use client'

import Link from 'next/link'
import { Archive } from 'lucide-react'
import { cn } from '@/lib/utils'
import { MaterialSymbol } from '@/components/ui/material-symbol'
import type { Frequency, Habit } from '@/lib/types'

const ICONS: Record<string, string> = {
  check: '✅',
  water: '💧',
  exercise: '🏃',
  book: '📚',
  meditation: '🧘',
  sleep: '😴',
  diet: '🥗',
  journal: '📝',
}

function frequencyLabel(f: Frequency): string {
  if (f === 'daily') return 'Sesión diaria'
  if (f === 'weekly') return 'Semanal'
  return 'Personalizado'
}

interface HudHabitRowProps {
  habit: Habit
  isCompleted: boolean
  currentStreak: number
  onToggle: (habitId: string) => Promise<void>
  onArchive?: (habitId: string) => Promise<void>
}

export function HudHabitRow({ habit, isCompleted, currentStreak, onToggle, onArchive }: HudHabitRowProps) {
  const icon = ICONS[habit.icon] || '✅'
  const subtitle = [habit.description?.trim() || null, frequencyLabel(habit.frequency)].filter(Boolean).join(' • ')

  return (
    <div className="magic-habit-card rounded-2xl p-5 flex items-center group relative overflow-hidden">
      <div
        className="w-1.5 h-12 rounded-full mr-6 flex-shrink-0"
        style={{ backgroundColor: habit.color }}
      />
      <div className="flex-1 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8 min-w-0">
        <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-3xl group-hover:bg-white/10 transition-colors flex-shrink-0">
          {icon}
        </div>
        <div className="flex-1 min-w-0">
          <h4
            className={cn(
              'text-lg font-bold text-white truncate font-display',
              isCompleted && 'line-through text-slate-500'
            )}
          >
            {habit.name}
          </h4>
          <p className="text-xs text-slate-500 font-medium truncate">{subtitle}</p>
        </div>
        <div className="hidden lg:flex items-center gap-2 opacity-20 flex-shrink-0">
          <div
            className="h-px w-24 bg-gradient-to-r from-transparent to-transparent"
            style={{
              backgroundImage: `linear-gradient(to right, ${habit.color}, transparent)`,
            }}
          />
          <span style={{ color: habit.color }}>
            <MaterialSymbol name="flare" className="text-xs" />
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          {currentStreak > 0 ? (
            <div className="flex items-center gap-2 px-4 py-2 bg-[#fb7185]/5 rounded-xl border border-[#fb7185]/10">
              <MaterialSymbol name="local_fire_department" className="text-[#fb7185] text-sm" filled />
              <span className="text-sm font-bold text-[#fb7185]">{currentStreak} días</span>
            </div>
          ) : (
            <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-xl border border-white/5">
              <MaterialSymbol name="schedule" className="text-slate-500 text-sm" />
              <span className="text-sm font-bold text-slate-500">Pendiente</span>
            </div>
          )}
          <div className="flex items-center gap-2 sm:gap-3 ml-auto sm:ml-0">
            <Link
              href={`/habits/${habit.id}/edit`}
              className="w-10 h-10 flex items-center justify-center text-slate-500 hover:text-white transition-colors"
              aria-label="Editar"
            >
              <MaterialSymbol name="edit" />
            </Link>
            {onArchive && (
              <button
                type="button"
                onClick={() => onArchive(habit.id)}
                className="w-10 h-10 flex items-center justify-center text-slate-500 hover:text-[#fb7185] transition-colors"
                aria-label="Archivar"
              >
                <Archive className="w-5 h-5" />
              </button>
            )}
            <button
              type="button"
              onClick={() => onToggle(habit.id)}
              className={cn(
                'w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all flex-shrink-0',
                isCompleted
                  ? 'border-teal-400 bg-teal-400 text-[#05080c] shadow-[0_0_15px_rgba(45,212,191,0.3)]'
                  : 'border-white/10 text-white/20 hover:border-teal-400/60 hover:text-teal-400'
              )}
              aria-label={isCompleted ? 'Marcar incompleto' : 'Marcar completo'}
            >
              <MaterialSymbol
                name={isCompleted ? 'check' : 'radio_button_unchecked'}
                weight={700}
                className={isCompleted ? 'text-lg' : ''}
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
