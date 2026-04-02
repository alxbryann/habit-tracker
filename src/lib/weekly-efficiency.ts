import { subDays, format, eachDayOfInterval } from 'date-fns'
import type { HabitCompletion } from '@/lib/types'

function countCompletionsBetween(
  completions: HabitCompletion[],
  start: Date,
  end: Date
): number {
  const days = eachDayOfInterval({ start, end })
  let total = 0
  for (const d of days) {
    const key = format(d, 'yyyy-MM-dd')
    total += completions.filter(c => c.completed_at === key).length
  }
  return total
}

/** Last 7 days vs previous 7 days completion rate delta (percentage points). */
export function weeklyEfficiencyDelta(completions: HabitCompletion[], habitCount: number): number {
  if (habitCount <= 0) return 0
  const end = new Date()
  const lastStart = subDays(end, 6)
  const prevEnd = subDays(end, 7)
  const prevStart = subDays(end, 13)

  const lastTotal = countCompletionsBetween(completions, lastStart, end)
  const prevTotal = countCompletionsBetween(completions, prevStart, prevEnd)

  const maxLast = 7 * habitCount
  const maxPrev = 7 * habitCount
  const rateLast = lastTotal / maxLast
  const ratePrev = prevTotal / maxPrev
  return Math.round((rateLast - ratePrev) * 100)
}

export function weeklyCompletionRatio(completions: HabitCompletion[], habitCount: number): number {
  if (habitCount <= 0) return 0
  const end = new Date()
  const start = subDays(end, 6)
  const total = countCompletionsBetween(completions, start, end)
  return total / (7 * habitCount)
}
