'use client'

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { Flame, Target, TrendingUp, Award } from 'lucide-react'
import { useHabits, useCompletions } from '@/hooks/use-habits'
import { useStats } from '@/hooks/use-stats'
import { HudPageHeader } from '@/components/layout/hud-page-header'
import { MaterialSymbol } from '@/components/ui/material-symbol'

const tickColor = '#94a3b8'
const gridStroke = 'rgba(255,255,255,0.06)'

export default function StatsPage() {
  const { habits, loading } = useHabits()
  const { completions } = useCompletions()
  const stats = useStats(habits, completions)

  if (loading) {
    return (
      <div className="flex-1 min-h-screen p-8 md:p-12 space-y-6 max-w-[1440px] mx-auto">
        <div className="h-24 bg-white/5 rounded-2xl animate-pulse" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="h-32 bg-white/5 rounded-3xl animate-pulse" />
          ))}
        </div>
        <div className="h-64 bg-white/5 rounded-[2rem] animate-pulse" />
      </div>
    )
  }

  return (
    <div className="flex-1 overflow-auto min-h-screen">
      <HudPageHeader
        eyebrow="Analítica"
        title="Estadísticas"
        subtitle="Resumen de hábitos, rachas y completados por día (últimos 7 días). Misma estética que tu dashboard HUD."
      />

      <div className="p-6 md:p-12 max-w-[1440px] mx-auto space-y-8 md:space-y-10 pb-16 md:pb-12">
        {stats.totalHabits === 0 ? (
          <div className="bento-card rounded-[2rem] p-12 md:p-16 text-center border border-white/[0.07]">
            <MaterialSymbol name="insights" className="text-5xl text-teal-400/40 mx-auto mb-4 block" />
            <h2 className="text-xl font-display font-bold text-white mb-2">Sin datos aún</h2>
            <p className="text-slate-500 text-sm max-w-md mx-auto">
              Crea hábitos y marca algunos días para ver gráficos y rachas en este panel.
            </p>
          </div>
        ) : (
          <>
            <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              <div className="bento-card rounded-3xl p-6 md:p-8 flex flex-col justify-between min-h-[140px] border border-white/[0.07] relative overflow-hidden group">
                <div className="relative z-10">
                  <p className="text-[10px] md:text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Hábitos activos</p>
                  <p className="text-4xl md:text-5xl font-display font-black text-white">{stats.totalHabits}</p>
                </div>
                <div className="relative z-10 mt-4 w-12 h-12 rounded-2xl bg-teal-400/10 flex items-center justify-center text-teal-400 border border-teal-400/20">
                  <Target className="w-6 h-6" />
                </div>
              </div>

              <div className="bento-card rounded-3xl p-6 md:p-8 flex flex-col justify-between min-h-[140px] border border-white/[0.07] relative overflow-hidden">
                <div className="relative z-10">
                  <p className="text-[10px] md:text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Mejor racha</p>
                  <p className="text-4xl md:text-5xl font-display font-black text-white">
                    {stats.bestCurrentStreak}
                    <span className="text-lg font-medium text-[#fb7185] ml-1">días</span>
                  </p>
                  <div className="mt-3 flex gap-1">
                    <div className="h-1 w-8 bg-[#fb7185] rounded-full" />
                    <div className="h-1 w-4 bg-[#fb7185]/30 rounded-full" />
                    <div className="h-1 w-2 bg-[#fb7185]/30 rounded-full" />
                  </div>
                </div>
                <div className="relative z-10 mt-4 w-12 h-12 rounded-2xl bg-[#fb7185]/10 flex items-center justify-center text-[#fb7185] border border-[#fb7185]/20 self-end">
                  <Flame className="w-6 h-6" />
                </div>
              </div>

              <div className="bento-card rounded-3xl p-6 md:p-8 flex flex-col justify-between min-h-[140px] border border-white/[0.07]">
                <div>
                  <p className="text-[10px] md:text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Completado hoy</p>
                  <p className="text-4xl md:text-5xl font-display font-black text-teal-400">{stats.completionRateToday}%</p>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-teal-400/10 flex items-center justify-center text-teal-400/80 border border-teal-400/20 self-end">
                  <TrendingUp className="w-6 h-6" />
                </div>
              </div>

              <div className="bento-card rounded-3xl p-6 md:p-8 flex flex-col justify-between min-h-[140px] border border-white/[0.07]">
                <div>
                  <p className="text-[10px] md:text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Total checks</p>
                  <p className="text-4xl md:text-5xl font-display font-black text-white">{stats.totalCompletions}</p>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-amber-400/10 flex items-center justify-center text-amber-400/90 border border-amber-400/20 self-end">
                  <Award className="w-6 h-6" />
                </div>
              </div>
            </section>

            <section className="bento-card rounded-[2rem] p-6 md:p-10 border border-white/[0.07] relative overflow-hidden">
              <div className="particle" style={{ top: '12%', left: '8%' }} />
              <div className="particle" style={{ bottom: '15%', right: '12%' }} />
              <div className="relative z-10 mb-6 md:mb-8">
                <p className="text-[10px] font-bold text-teal-500/60 uppercase tracking-[0.2em] font-display">Serie temporal</p>
                <h2 className="text-2xl md:text-3xl font-display font-bold text-white mt-1 tracking-tight">
                  Completados por día
                </h2>
                <p className="text-sm text-slate-500 mt-2">Últimos 7 días · etiquetas en español</p>
              </div>
              <div className="relative z-10 h-[240px] md:h-[280px] w-full -mx-1">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={stats.weeklyData} margin={{ top: 8, right: 8, left: -8, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} vertical={false} />
                    <XAxis
                      dataKey="label"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: tickColor, fontSize: 11, fontWeight: 600 }}
                      dy={8}
                    />
                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: tickColor, fontSize: 11 }}
                      allowDecimals={false}
                    />
                    <Tooltip
                      cursor={{ fill: 'rgba(45, 212, 191, 0.06)' }}
                      contentStyle={{
                        backgroundColor: 'rgba(8, 12, 18, 0.96)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: '14px',
                        color: '#e2e8f0',
                        boxShadow: '0 12px 40px -12px rgba(0,0,0,0.6)',
                      }}
                      labelStyle={{ color: '#94a3b8', fontSize: 11, fontWeight: 700, textTransform: 'uppercase' }}
                      formatter={value => [value, 'Completados']}
                    />
                    <Bar
                      dataKey="count"
                      fill="url(#barTeal)"
                      radius={[8, 8, 0, 0]}
                      maxBarSize={48}
                    />
                    <defs>
                      <linearGradient id="barTeal" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#5eead4" stopOpacity={1} />
                        <stop offset="100%" stopColor="#2dd4bf" stopOpacity={0.85} />
                      </linearGradient>
                    </defs>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </section>

            {stats.habitStreaks.length > 0 ? (
              <section className="space-y-4">
                <div>
                  <p className="text-[10px] font-bold text-teal-500/60 uppercase tracking-[0.2em] font-display">Detalle</p>
                  <h2 className="text-2xl font-display font-bold text-white mt-1 tracking-tight">Rachas por hábito</h2>
                  <p className="text-sm text-slate-500 mt-1">Racha actual y récord histórico</p>
                </div>
                <div className="grid gap-3">
                  {stats.habitStreaks.map(({ habit, current, best }) => (
                    <div
                      key={habit.id}
                      className="magic-habit-card rounded-2xl px-5 py-4 flex items-center gap-4 border border-white/[0.06]"
                    >
                      <div
                        className="w-1.5 h-10 rounded-full flex-shrink-0"
                        style={{ backgroundColor: habit.color }}
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-display font-bold text-white truncate">{habit.name}</p>
                        <p className="text-xs text-slate-500 mt-0.5">Mejor racha histórica: {best} días</p>
                      </div>
                      <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#fb7185]/10 border border-[#fb7185]/15 flex-shrink-0">
                        <Flame className="w-4 h-4 text-[#fb7185]" />
                        <span className="text-sm font-bold text-[#fb7185] tabular-nums">{current}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ) : null}
          </>
        )}
      </div>
    </div>
  )
}
