'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'
import type { Habit, Frequency } from '@/lib/types'

const COLORS = ['#2dd4bf', '#fb7185', '#5b5a8b', '#6366f1', '#ec4899', '#f97316', '#22c55e', '#06b6d4']
const ICONS = [
  { value: 'check', label: '✅' },
  { value: 'water', label: '💧' },
  { value: 'exercise', label: '🏃' },
  { value: 'book', label: '📚' },
  { value: 'meditation', label: '🧘' },
  { value: 'sleep', label: '😴' },
  { value: 'diet', label: '🥗' },
  { value: 'journal', label: '📝' },
]

function HudSection({
  eyebrow,
  title,
  hint,
  children,
}: {
  eyebrow: string
  title: string
  hint?: string
  children: React.ReactNode
}) {
  return (
    <section className="rounded-[1.25rem] border border-white/[0.08] bg-white/[0.02] p-5 md:p-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)]">
      <div className="mb-4 md:mb-5">
        <p className="text-[10px] font-bold text-teal-500/65 uppercase tracking-[0.2em] font-display">{eyebrow}</p>
        <h3 className="text-lg font-display font-bold text-white mt-1 tracking-tight">{title}</h3>
        {hint ? <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">{hint}</p> : null}
      </div>
      {children}
    </section>
  )
}

interface HabitFormProps {
  initial?: Partial<Habit>
  onSubmit: (data: Omit<Habit, 'id' | 'user_id' | 'created_at' | 'archived_at'>) => Promise<void>
  submitLabel?: string
  variant?: 'default' | 'hud'
}

const hudInput =
  'h-11 rounded-xl border-white/10 bg-white/[0.04] text-white placeholder:text-slate-500 shadow-inner shadow-black/20 focus-visible:border-teal-400/40 focus-visible:ring-2 focus-visible:ring-teal-400/25 focus-visible:ring-offset-0 focus-visible:ring-offset-transparent'

export function HabitForm({ initial, onSubmit, submitLabel = 'Guardar', variant = 'default' }: HabitFormProps) {
  const [name, setName] = useState(initial?.name ?? '')
  const [description, setDescription] = useState(initial?.description ?? '')
  const [frequency, setFrequency] = useState<Frequency>(initial?.frequency ?? 'daily')
  const [color, setColor] = useState(initial?.color ?? '#2dd4bf')
  const [icon, setIcon] = useState(initial?.icon ?? 'check')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return
    setLoading(true)
    setError(null)
    try {
      await onSubmit({ name: name.trim(), description: description.trim() || null, frequency, frequency_days: null, color, icon })
      router.push('/habits')
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Error al guardar')
    } finally {
      setLoading(false)
    }
  }

  const hud = variant === 'hud'

  if (!hud) {
    return (
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="name">Nombre del hábito *</Label>
          <Input id="name" value={name} onChange={e => setName(e.target.value)} placeholder="Ej: Ejercicio diario" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="description">Descripción (opcional)</Label>
          <Input
            id="description"
            value={description ?? ''}
            onChange={e => setDescription(e.target.value)}
            placeholder="Ej: 30 minutos de cardio"
          />
        </div>
        <div className="space-y-2">
          <Label>Frecuencia</Label>
          <div className="flex gap-2">
            {(['daily', 'weekly'] as Frequency[]).map(f => (
              <button
                key={f}
                type="button"
                onClick={() => setFrequency(f)}
                className={cn(
                  'px-4 py-2 rounded-lg text-sm font-medium border transition-all',
                  frequency === f
                    ? 'bg-primary text-primary-foreground border-transparent'
                    : 'bg-card text-foreground border border-ghost hover:bg-accent'
                )}
              >
                {f === 'daily' ? 'Diario' : 'Semanal'}
              </button>
            ))}
          </div>
        </div>
        <div className="space-y-2">
          <Label>Color</Label>
          <div className="flex gap-2 flex-wrap">
            {COLORS.map(c => (
              <button
                key={c}
                type="button"
                onClick={() => setColor(c)}
                className={cn(
                  'w-8 h-8 rounded-full transition-transform',
                  color === c ? 'scale-125 ring-2 ring-offset-2 ring-primary ring-offset-background' : 'hover:scale-110'
                )}
                style={{ backgroundColor: c }}
              />
            ))}
          </div>
        </div>
        <div className="space-y-2">
          <Label>Icono</Label>
          <div className="flex gap-2 flex-wrap">
            {ICONS.map(({ value, label }) => (
              <button
                key={value}
                type="button"
                onClick={() => setIcon(value)}
                className={cn(
                  'w-10 h-10 text-xl rounded-lg border transition-colors',
                  icon === value ? 'border-primary bg-secondary' : 'border border-ghost bg-card hover:bg-accent'
                )}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        {error && <div className="text-sm text-destructive bg-destructive/10 rounded-md p-3 border border-destructive/20">{error}</div>}
        <div className="flex gap-3 pt-2">
          <Button type="button" variant="outline" onClick={() => router.back()} className="flex-1">
            Cancelar
          </Button>
          <Button type="submit" disabled={loading || !name.trim()} className="flex-1">
            {loading ? 'Guardando...' : submitLabel}
          </Button>
        </div>
      </form>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 md:space-y-6">
      <HudSection
        eyebrow="Identidad"
        title="Nombre y detalle"
        hint="Un nombre claro y una nota corta te ayudan a mantener el hábito visible en el HUD."
      >
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-slate-300 text-xs font-semibold uppercase tracking-wider">
              Nombre del hábito *
            </Label>
            <Input
              id="name"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Ej: Meditación matutina"
              required
              className={hudInput}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="description" className="text-slate-300 text-xs font-semibold uppercase tracking-wider">
              Descripción (opcional)
            </Label>
            <Input
              id="description"
              value={description ?? ''}
              onChange={e => setDescription(e.target.value)}
              placeholder="Ej: 10 minutos antes del café"
              className={hudInput}
            />
          </div>
        </div>
      </HudSection>

      <HudSection eyebrow="Ritmo" title="Frecuencia" hint="Define si el objetivo es diario o una vez por semana.">
        <div className="inline-flex p-1 rounded-full bg-white/[0.04] border border-white/10">
          {(['daily', 'weekly'] as Frequency[]).map(f => (
            <button
              key={f}
              type="button"
              onClick={() => setFrequency(f)}
              className={cn(
                'px-5 py-2.5 rounded-full text-sm font-semibold transition-all min-w-[7rem]',
                frequency === f
                  ? 'bg-teal-500 text-[#05080c] shadow-[0_0_20px_rgba(45,212,191,0.25)]'
                  : 'text-slate-400 hover:text-white'
              )}
            >
              {f === 'daily' ? 'Diario' : 'Semanal'}
            </button>
          ))}
        </div>
      </HudSection>

      <HudSection eyebrow="Apariencia" title="Color del riel" hint="El color marca el borde izquierdo en la lista de hábitos.">
        <div className="flex flex-wrap gap-3">
          {COLORS.map(c => (
            <button
              key={c}
              type="button"
              onClick={() => setColor(c)}
              title={c}
              className={cn(
                'w-10 h-10 rounded-full transition-all ring-2 ring-offset-2 ring-offset-[#0a0f14]',
                color === c ? 'ring-teal-400 scale-110 shadow-[0_0_16px_rgba(45,212,191,0.35)]' : 'ring-transparent hover:scale-105'
              )}
              style={{ backgroundColor: c }}
            />
          ))}
        </div>
      </HudSection>

      <HudSection eyebrow="Icono" title="Emoji en tarjeta" hint="Se muestra en el dashboard junto al nombre.">
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
          {ICONS.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              onClick={() => setIcon(value)}
              className={cn(
                'aspect-square text-2xl rounded-xl border transition-all flex items-center justify-center',
                icon === value
                  ? 'border-teal-400/80 bg-teal-400/10 shadow-[0_0_12px_rgba(45,212,191,0.15)]'
                  : 'border-white/10 bg-white/[0.03] hover:bg-white/[0.07] hover:border-white/15'
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </HudSection>

      {error ? (
        <div className="text-sm text-[#fb7185] bg-[#fb7185]/10 rounded-xl p-4 border border-[#fb7185]/20 flex items-start gap-3">
          <span className="text-lg leading-none">!</span>
          <span>{error}</span>
        </div>
      ) : null}

      <div className="flex flex-col-reverse sm:flex-row gap-3 pt-2 border-t border-white/5">
        <Button
          type="button"
          variant="outline"
          onClick={() => router.back()}
          className="flex-1 h-11 rounded-full border-white/15 bg-white/[0.03] text-slate-300 hover:bg-white/[0.08] hover:text-white"
        >
          Cancelar
        </Button>
        <Button
          type="submit"
          disabled={loading || !name.trim()}
          className="flex-1 h-11 rounded-full border-0 bg-gradient-to-br from-teal-400 to-teal-600 text-[#05080c] font-bold shadow-[0_0_24px_rgba(45,212,191,0.35)] hover:opacity-[0.96] disabled:opacity-40"
        >
          {loading ? 'Guardando...' : submitLabel}
        </Button>
      </div>
    </form>
  )
}
