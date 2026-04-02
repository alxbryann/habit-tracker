'use client'

import { use } from 'react'
import { HabitForm } from '@/components/habits/habit-form'
import { HudPageHeader } from '@/components/layout/hud-page-header'
import { useHabits } from '@/hooks/use-habits'
import type { Habit } from '@/lib/types'

export default function EditHabitPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const { habits, updateHabit } = useHabits()
  const habit = habits.find(h => h.id === id)

  if (!habit) {
    return (
      <div className="flex-1 min-h-screen flex flex-col items-center justify-center gap-4 p-8">
        <div className="h-10 w-10 rounded-full border-2 border-teal-400/30 border-t-teal-400 animate-spin" />
        <p className="text-sm text-slate-500">Cargando hábito…</p>
      </div>
    )
  }

  const handleSubmit = async (data: Omit<Habit, 'id' | 'user_id' | 'created_at' | 'archived_at'>) => {
    await updateHabit(id, data)
  }

  return (
    <div className="flex-1 overflow-auto min-h-screen">
      <HudPageHeader
        eyebrow="Editar"
        title={habit.name}
        subtitle="Actualiza frecuencia, color o icono. Los cambios se reflejan al instante en el dashboard."
      />
      <div className="p-6 md:p-12 max-w-2xl">
        <div className="bento-card rounded-[1.75rem] p-6 md:p-10 border border-white/[0.07]">
          <HabitForm variant="hud" initial={habit} onSubmit={handleSubmit} submitLabel="Guardar cambios" />
        </div>
      </div>
    </div>
  )
}
