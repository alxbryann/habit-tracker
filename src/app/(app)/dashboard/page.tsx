'use client'

import Link from 'next/link'
import { useMemo } from 'react'
import { HudHabitRow } from '@/components/habits/hud-habit-row'
import { DashboardHeader } from '@/components/dashboard/dashboard-header'
import { useHabits, useCompletions } from '@/hooks/use-habits'
import { useStats } from '@/hooks/use-stats'
import { weeklyEfficiencyDelta, weeklyCompletionRatio } from '@/lib/weekly-efficiency'
import { MaterialSymbol } from '@/components/ui/material-symbol'

const RING_R = 88
const RING_C = 2 * Math.PI * RING_R

export default function DashboardPage() {
  const { habits, loading: habitsLoading, archiveHabit } = useHabits()
  const { completions, toggleCompletion, isCompletedToday } = useCompletions()
  const stats = useStats(habits, completions)

  const deltaPct = useMemo(
    () => weeklyEfficiencyDelta(completions, stats.totalHabits),
    [completions, stats.totalHabits]
  )

  const weeklyRatio = useMemo(
    () => weeklyCompletionRatio(completions, stats.totalHabits),
    [completions, stats.totalHabits]
  )

  const ringOffset = useMemo(() => {
    const pct = stats.totalHabits > 0 ? stats.todayCompletions / stats.totalHabits : 0
    return RING_C * (1 - pct)
  }, [stats.todayCompletions, stats.totalHabits])

  const remaining = Math.max(0, stats.totalHabits - stats.todayCompletions)
  const completionPct = stats.completionRateToday

  const filledSegments = Math.min(4, Math.ceil(weeklyRatio * 4 - 0.001))

  if (habitsLoading) {
    return (
      <div className="flex-1 p-8 md:p-12">
        <div className="animate-pulse space-y-4 max-w-[1440px] mx-auto">
          <div className="h-24 bg-white/5 rounded-2xl" />
          <div className="h-48 bg-white/5 rounded-[2rem]" />
          <div className="h-32 bg-white/5 rounded-2xl" />
        </div>
      </div>
    )
  }

  return (
    <main className="flex-1 min-h-screen overflow-auto">
      <DashboardHeader />

      <div className="p-6 md:p-12 max-w-[1440px] mx-auto space-y-10 md:space-y-12">
        <section className="grid grid-cols-12 gap-6 items-stretch">
          <div className="col-span-12 md:col-span-7 bento-card rounded-[2rem] p-6 md:p-10 flex flex-col sm:flex-row items-center gap-8 md:gap-10 relative overflow-hidden group">
            <div className="particle" style={{ top: '15%', left: '10%' }} />
            <div className="particle" style={{ top: '80%', left: '5%' }} />
            <div className="particle" style={{ top: '20%', right: '15%' }} />
            <div className="particle" style={{ bottom: '10%', right: '25%' }} />
            <div className="relative flex-shrink-0">
              <svg className="w-40 h-40 md:w-48 md:h-48 progress-ring" viewBox="0 0 192 192">
                <circle
                  className="text-white/5"
                  cx="96"
                  cy="96"
                  fill="transparent"
                  r={RING_R}
                  stroke="currentColor"
                  strokeWidth="12"
                />
                <circle
                  className="text-teal-400"
                  cx="96"
                  cy="96"
                  fill="transparent"
                  r={RING_R}
                  stroke="currentColor"
                  strokeDasharray={RING_C}
                  strokeDashoffset={ringOffset}
                  strokeLinecap="round"
                  strokeWidth="12"
                  style={{ filter: 'drop-shadow(0 0 8px rgba(45,212,191,0.5))' }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-4xl md:text-5xl font-display font-black text-white tracking-tighter">
                  {stats.todayCompletions}
                  <span className="text-teal-400/50">/</span>
                  {stats.totalHabits || 0}
                </span>
                <span className="text-[10px] font-bold text-teal-400 uppercase tracking-widest mt-1">Hoy</span>
              </div>
            </div>
            <div className="space-y-4 text-center sm:text-left">
              <h2 className="text-2xl md:text-3xl font-display font-bold text-white leading-tight">Progreso de hoy</h2>
              <p className="text-slate-400 leading-relaxed max-w-xs mx-auto sm:mx-0">
                {stats.totalHabits === 0 ? (
                  <>Crea hábitos para ver tu progreso diario aquí.</>
                ) : (
                  <>
                    Estás al <span className="text-teal-400 font-bold">{completionPct}%</span> de tu meta diaria.
                    {remaining > 0 ? (
                      <>
                        {' '}
                        Solo faltan {remaining} {remaining === 1 ? 'hábito' : 'hábitos'} para un día perfecto.
                      </>
                    ) : (
                      <> ¡Día perfecto!</>
                    )}
                  </>
                )}
              </p>
              <div className="flex gap-2 justify-center sm:justify-start">
                <div className="hud-dot" />
                <div className="hud-dot" />
                <div className="hud-dot" />
              </div>
            </div>
          </div>

          <div className="col-span-12 md:col-span-5 grid grid-rows-2 gap-6">
            <div className="bento-card rounded-3xl p-6 md:p-8 flex items-center justify-between relative overflow-hidden">
              <div className="relative z-10">
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Mejor racha</p>
                <h3 className="text-4xl md:text-5xl font-display font-black text-white">
                  {stats.bestCurrentStreak}{' '}
                  <span className="text-lg font-medium text-[#fb7185]">días</span>
                </h3>
                <div className="mt-4 flex gap-1">
                  <div className="h-1 w-8 bg-[#fb7185] rounded-full" />
                  <div className="h-1 w-4 bg-[#fb7185]/30 rounded-full" />
                  <div className="h-1 w-2 bg-[#fb7185]/30 rounded-full" />
                </div>
              </div>
              <div className="relative z-10 w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-[#fb7185]/10 flex items-center justify-center text-[#fb7185] border border-[#fb7185]/20">
                <MaterialSymbol name="local_fire_department" className="text-3xl md:text-4xl" filled />
              </div>
              <div className="absolute -right-4 -bottom-4 opacity-10 rotate-12 pointer-events-none">
                <MaterialSymbol name="insights" className="text-[100px] md:text-[120px]" />
              </div>
            </div>

            <div className="bento-card rounded-3xl p-6 md:p-8 flex flex-col justify-between">
              <div className="flex justify-between items-start gap-4">
                <div>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Completado</p>
                  <h3 className="text-3xl md:text-4xl font-display font-black text-teal-400">{completionPct}%</h3>
                </div>
                <MaterialSymbol name="signal_cellular_alt" className="text-teal-400/40 text-2xl flex-shrink-0" />
              </div>
              <div className="space-y-2 mt-4">
                <div className="flex justify-between text-[10px] font-bold uppercase text-slate-500 tracking-tighter gap-2">
                  <span>Eficiencia semanal</span>
                  <span className="text-teal-400 whitespace-nowrap">
                    {deltaPct >= 0 ? '+' : ''}
                    {deltaPct}% vs anterior
                  </span>
                </div>
                <div className="h-2 w-full bg-white/5 rounded-full flex gap-1 overflow-hidden">
                  {[0, 1, 2, 3].map(i => (
                    <div
                      key={i}
                      className={`h-full flex-1 rounded-sm ${i < filledSegments ? 'bg-teal-400' : 'bg-teal-400/20'}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-6 md:space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-display font-bold text-white tracking-tight">Mis hábitos</h2>
              <p className="text-sm text-slate-500">Gestión de objetivos activos</p>
            </div>
            <Link
              href="/habits/new"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-teal-500 text-[#05080c] rounded-full font-bold text-sm hover:shadow-[0_0_20px_rgba(45,212,191,0.4)] transition-all transform hover:-translate-y-0.5 w-full sm:w-auto"
            >
              <MaterialSymbol name="add" className="text-lg" weight={700} />
              + Nuevo
            </Link>
          </div>

          {habits.length === 0 ? (
            <div className="bento-card rounded-2xl p-12 text-center">
              <span className="text-4xl mb-3 block">🌱</span>
              <h3 className="text-lg font-display font-bold text-white mb-1">Sin hábitos aún</h3>
              <p className="text-slate-500 text-sm mb-6">Crea tu primer hábito para comenzar</p>
              <Link
                href="/habits/new"
                className="inline-flex items-center gap-2 px-6 py-3 bg-teal-500 text-[#05080c] rounded-full font-bold text-sm hover:shadow-[0_0_20px_rgba(45,212,191,0.4)] transition-all"
              >
                <MaterialSymbol name="add" weight={700} />
                Crear hábito
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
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
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-8 md:pb-12">
          <div className="lg:col-span-2 bento-card p-8 md:p-10 rounded-[2.5rem] relative overflow-hidden group">
            <div className="relative z-10 max-w-md">
              <h2 className="text-2xl font-display font-bold text-white mb-3">Comunidad</h2>
              <p className="text-slate-400 text-sm mb-8 leading-relaxed">
                Únete a miles de personas que están forjando su disciplina cada día en nuestra red global.
              </p>
              <button
                type="button"
                className="px-8 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-white text-sm font-bold transition-all"
              >
                Explorar Grupos
              </button>
            </div>
            <div className="absolute -right-10 -bottom-10 text-white/5 scale-150 rotate-12 pointer-events-none">
              <MaterialSymbol name="groups" className="text-[180px] md:text-[200px]" />
            </div>
          </div>
          <div className="bento-card p-8 md:p-10 rounded-[2.5rem] border-teal-500/10 flex flex-col justify-between">
            <div className="flex justify-between items-start gap-2">
              <div>
                <h2 className="text-xl font-display font-bold text-white">Sugerencia</h2>
                <p className="text-xs font-bold text-teal-400/60 uppercase tracking-widest mt-1">Semanal</p>
              </div>
              <div className="w-10 h-10 bg-teal-400/10 rounded-lg flex items-center justify-center text-teal-400 flex-shrink-0">
                <MaterialSymbol name="auto_awesome" className="text-xl" />
              </div>
            </div>
            <p className="text-slate-300 italic text-sm leading-relaxed mt-6">
              &quot;Intenta realizar tu meditación justo después de beber agua para crear una cadena de hábitos
              sólida.&quot;
            </p>
            <div className="mt-8 flex items-center gap-2">
              <div className="h-1 w-12 bg-teal-400 rounded-full" />
              <div className="h-1 w-4 bg-white/10 rounded-full" />
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
