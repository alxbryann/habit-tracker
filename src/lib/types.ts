export type Frequency = 'daily' | 'weekly' | 'custom'

export interface Habit {
  id: string
  user_id: string
  name: string
  description: string | null
  frequency: Frequency
  frequency_days: number[] | null
  color: string
  icon: string
  created_at: string
  archived_at: string | null
}

export interface HabitCompletion {
  id: string
  habit_id: string
  user_id: string
  completed_at: string
  notes: string | null
}

export interface HabitWithStats extends Habit {
  current_streak: number
  best_streak: number
  completions_this_week: number
  is_completed_today: boolean
}
