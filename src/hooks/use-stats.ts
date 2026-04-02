'use client'

import { useMemo } from 'react'
import type { Habit, HabitCompletion } from '@/lib/types'
import { calculateStreak } from '@/lib/utils'
import { subDays, format } from 'date-fns'
import { es } from 'date-fns/locale'

export function useStats(habits: Habit[], completions: HabitCompletion[]) {
  return useMemo(() => {
    const totalHabits = habits.length
    const today = format(new Date(), 'yyyy-MM-dd')
    const todayCompletions = completions.filter(c => c.completed_at === today).length
    const completionRateToday = totalHabits > 0 ? Math.round((todayCompletions / totalHabits) * 100) : 0

    // Weekly data for chart
    const weeklyData = Array.from({ length: 7 }, (_, i) => {
      const date = format(subDays(new Date(), 6 - i), 'yyyy-MM-dd')
      const count = completions.filter(c => c.completed_at === date).length
      const label = format(subDays(new Date(), 6 - i), 'EEE', { locale: es })
      return { date, count, label, total: totalHabits }
    })

    // Per-habit streaks
    const habitStreaks = habits.map(habit => {
      const habitCompletions = completions
        .filter(c => c.habit_id === habit.id)
        .map(c => c.completed_at)
      const streak = calculateStreak(habitCompletions)
      return { habit, ...streak }
    })

    const bestCurrentStreak = Math.max(0, ...habitStreaks.map(h => h.current))
    const totalCompletions = completions.length

    return {
      totalHabits,
      todayCompletions,
      completionRateToday,
      weeklyData,
      habitStreaks,
      bestCurrentStreak,
      totalCompletions,
    }
  }, [habits, completions])
}
