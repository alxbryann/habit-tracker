import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { format, isToday, isYesterday, differenceInDays } from 'date-fns'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: string | Date): string {
  const d = typeof date === 'string' ? new Date(date) : date
  if (isToday(d)) return 'Hoy'
  if (isYesterday(d)) return 'Ayer'
  return format(d, 'dd MMM yyyy')
}

export function getTodayString(): string {
  return format(new Date(), 'yyyy-MM-dd')
}

export function calculateStreak(completionDates: string[]): { current: number; best: number } {
  if (completionDates.length === 0) return { current: 0, best: 0 }

  const sorted = [...completionDates].sort().reverse()
  let current = 0
  let best = 0
  let streak = 0

  const today = getTodayString()
  const yesterday = format(new Date(Date.now() - 86400000), 'yyyy-MM-dd')

  // Check if streak is still active
  if (sorted[0] !== today && sorted[0] !== yesterday) {
    current = 0
  } else {
    let prev = sorted[0]
    streak = 1
    for (let i = 1; i < sorted.length; i++) {
      const diff = differenceInDays(new Date(prev), new Date(sorted[i]))
      if (diff === 1) {
        streak++
        prev = sorted[i]
      } else {
        break
      }
    }
    current = streak
  }

  // Calculate best streak
  let tempStreak = 1
  for (let i = 1; i < sorted.length; i++) {
    const diff = differenceInDays(new Date(sorted[i-1]), new Date(sorted[i]))
    if (diff === 1) {
      tempStreak++
    } else {
      best = Math.max(best, tempStreak)
      tempStreak = 1
    }
  }
  best = Math.max(best, tempStreak, current)

  return { current, best }
}
