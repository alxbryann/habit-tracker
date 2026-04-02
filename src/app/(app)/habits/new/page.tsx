'use client'

import { HabitForm } from '@/components/habits/habit-form'
import { HudPageHeader } from '@/components/layout/hud-page-header'
import { useHabits } from '@/hooks/use-habits'
import type { Habit } from '@/lib/types'

export default function NewHabitPage() {
  const { createHabit } = useHabits()

  const handleSubmit = async (data: Omit<Habit, 'id' | 'user_id' | 'created_at' | 'archived_at'>) => {
    await createHabit(data)
  }

  return (
    <div className="flex-1 overflow-auto min-h-screen">
      <HudPageHeader
        eyebrow="Nuevo registro"
        title="Crear hábito"
        subtitle="Configura nombre, frecuencia y apariencia. Todo encaja con el panel HUD."
      />
      <div className="p-6 md:p-12 max-w-2xl">
        <div className="bento-card rounded-[1.75rem] p-6 md:p-10 border border-white/[0.07]">
          <HabitForm variant="hud" onSubmit={handleSubmit} submitLabel="Crear hábito" />
        </div>
      </div>
    </div>
  )
}
