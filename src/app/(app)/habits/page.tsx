'use client'

import Link from 'next/link'
import { HudHabitRow } from '@/components/habits/hud-habit-row'
import { useHabits, useCompletions } from '@/hooks/use-habits'
import { useStats } from '@/hooks/use-stats'
import { MaterialSymbol } from '@/components/ui/material-symbol'
import { HudHabitRowSkeleton } from '@/components/layout/hud-skeletons'

export default function HabitsPage() {
  const { habits, loading, archiveHabit } = useHabits()
  const { completions, toggleCompletion, isCompletedToday } = useCompletions()
  const stats = useStats(habits, completions)

  return (
    <div className="flex-1 overflow-auto min-h-screen">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 px-6 md:px-12 py-6 border-b border-white/5">
        <h1 className="text-2xl font-display font-bold text-white">Mis hábitos</h1>
        <Link
          href="/habits/new"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-teal-500 text-[#05080c] rounded-full font-bold text-sm hover:shadow-[0_0_20px_rgba(45,212,191,0.4)] transition-all shrink-0"
        >
          <MaterialSymbol name="add" className="text-lg" weight={700} />
          Nuevo hábito
        </Link>
      </div>

      <div className="p-6 md:px-12 md:pb-12">
        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3, 4].map(i => (
              <HudHabitRowSkeleton key={i} />
            ))}
          </div>
        ) : habits.length === 0 ? (
          <div className="text-center py-16 bento-card rounded-2xl border-dashed border-white/10">
            <span className="text-5xl mb-4 block">🌱</span>
            <h3 className="text-lg font-display font-bold text-white mb-2">Sin hábitos</h3>
            <p className="text-slate-500 text-sm mb-6">Comienza creando tu primer hábito</p>
            <Link
              href="/habits/new"
              className="inline-flex items-center gap-2 px-6 py-3 bg-teal-500 text-[#05080c] rounded-full font-bold text-sm"
            >
              <MaterialSymbol name="add" weight={700} />
              Crear hábito
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {habits.map(habit => {
              const habitStats = stats.habitStreaks.find(h => h.habit.id === habit.id)
              return (
                <HudHabitRow
                  key={habit.id}
                  habit={habit}
                  isCompleted={isCompletedToday(habit.id)}
                  currentStreak={habitStats?.current ?? 0}
                  onToggle={toggleCompletion}
                  onArchive={archiveHabit}
                />
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
