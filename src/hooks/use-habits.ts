'use client'

import { useState, useEffect, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'
import type { Habit, HabitCompletion } from '@/lib/types'
import { getTodayString } from '@/lib/utils'

export function useHabits() {
  const [habits, setHabits] = useState<Habit[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const supabase = createClient()

  const fetchHabits = useCallback(async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('habits')
      .select('*')
      .is('archived_at', null)
      .order('created_at', { ascending: true })

    if (error) setError(error.message)
    else setHabits(data || [])
    setLoading(false)
  }, [supabase])

  useEffect(() => { fetchHabits() }, [fetchHabits])

  const createHabit = async (habit: Omit<Habit, 'id' | 'user_id' | 'created_at' | 'archived_at'>) => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return null

    const { data, error } = await supabase
      .from('habits')
      .insert({ ...habit, user_id: user.id })
      .select()
      .single()

    if (error) throw new Error(error.message)
    setHabits(prev => [...prev, data])
    return data
  }

  const updateHabit = async (id: string, updates: Partial<Habit>) => {
    const { data, error } = await supabase
      .from('habits')
      .update(updates)
      .eq('id', id)
      .select()
      .single()

    if (error) throw new Error(error.message)
    setHabits(prev => prev.map(h => h.id === id ? data : h))
    return data
  }

  const archiveHabit = async (id: string) => {
    await updateHabit(id, { archived_at: new Date().toISOString() })
    setHabits(prev => prev.filter(h => h.id !== id))
  }

  return { habits, loading, error, refetch: fetchHabits, createHabit, updateHabit, archiveHabit }
}

export function useCompletions(habitId?: string) {
  const [completions, setCompletions] = useState<HabitCompletion[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  const fetchCompletions = useCallback(async () => {
    let query = supabase.from('habit_completions').select('*')
    if (habitId) query = query.eq('habit_id', habitId)
    const { data } = await query.order('completed_at', { ascending: false })
    setCompletions(data || [])
    setLoading(false)
  }, [supabase, habitId])

  useEffect(() => { fetchCompletions() }, [fetchCompletions])

  const toggleCompletion = async (habitId: string) => {
    const today = getTodayString()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    const existing = completions.find(c => c.habit_id === habitId && c.completed_at === today)

    if (existing) {
      await supabase.from('habit_completions').delete().eq('id', existing.id)
      setCompletions(prev => prev.filter(c => c.id !== existing.id))
    } else {
      const { data } = await supabase
        .from('habit_completions')
        .insert({ habit_id: habitId, user_id: user.id, completed_at: today })
        .select()
        .single()
      if (data) setCompletions(prev => [data, ...prev])
    }
  }

  const isCompletedToday = (habitId: string) => {
    const today = getTodayString()
    return completions.some(c => c.habit_id === habitId && c.completed_at === today)
  }

  return { completions, loading, refetch: fetchCompletions, toggleCompletion, isCompletedToday }
}
