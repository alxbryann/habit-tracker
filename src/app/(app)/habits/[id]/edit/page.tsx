'use client'

import { use } from 'react'
import Link from 'next/link'
import { HabitForm } from '@/components/habits/habit-form'
import { HudPageHeader } from '@/components/layout/hud-page-header'
import { HabitEditorPageSkeleton } from '@/components/layout/hud-skeletons'
import { useHabits } from '@/hooks/use-habits'
import type { Habit } from '@/lib/types'

export default function EditHabitPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const { habits, loading, updateHabit } = useHabits()
  const habit = habits.find(h => h.id === id)

  if (loading) {
    return <HabitEditorPageSkeleton />
  }

  if (!habit) {
    return (
      <div className="flex-1 min-h-screen flex flex-col items-center justify-center gap-6 p-8 text-center">
        <p className="text-lg font-display font-bold text-white">No encontramos este hábito</p>
        <p className="text-sm text-slate-500 max-w-sm">Puede haber sido archivado o el enlace no es válido.</p>
        <Link
          href="/habits"
          className="inline-flex items-center justify-center px-6 py-3 bg-teal-500 text-[#05080c] rounded-full font-bold text-sm hover:shadow-[0_0_20px_rgba(45,212,191,0.4)] transition-all"
        >
          Volver a mis hábitos
        </Link>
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
