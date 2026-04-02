'use client'

import { useEffect, useState } from 'react'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'
import { createClient } from '@/lib/supabase/client'
import { MaterialSymbol } from '@/components/ui/material-symbol'

export function DashboardHeader() {
  const [displayName, setDisplayName] = useState('Usuario')
  const today = format(new Date(), "EEEE, d 'de' MMMM", { locale: es })

  useEffect(() => {
    const supabase = createClient()
    supabase.auth.getUser().then(({ data: { user } }) => {
      const email = user?.email
      if (email) {
        const local = email.split('@')[0]
        setDisplayName(local ? local.charAt(0).toUpperCase() + local.slice(1) : 'Usuario')
      }
    })
  }, [])

  const initial = displayName.charAt(0).toUpperCase()

  return (
    <header className="h-28 flex items-center justify-between px-6 md:px-12 relative z-20">
      <div>
        <p className="text-[10px] font-bold text-teal-500/60 uppercase tracking-[0.2em] font-display">{today}</p>
        <h1 className="text-3xl md:text-4xl font-display font-extrabold text-white mt-1">
          Buenos <span className="aurora-text">días</span> 👋
        </h1>
      </div>
      <div className="flex items-center gap-4 md:gap-6">
        <button
          type="button"
          className="relative w-11 h-11 md:w-12 md:h-12 rounded-xl bento-card flex items-center justify-center text-slate-300 hover:text-teal-400 transition-colors"
          aria-label="Notificaciones"
        >
          <MaterialSymbol name="notifications" />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-[#fb7185] rounded-full border-2 border-[#05080c]" />
        </button>
        <div className="flex items-center gap-3 bg-white/5 pl-2 pr-3 md:pr-4 py-2 rounded-2xl border border-white/5">
          <div className="w-9 h-9 md:w-10 md:h-10 rounded-lg bg-gradient-to-br from-teal-400/30 to-[#fb7185]/20 flex items-center justify-center text-sm font-bold text-white ring-1 ring-white/20">
            {initial}
          </div>
          <div className="hidden sm:block min-w-0">
            <p className="text-sm font-bold text-white truncate max-w-[140px]">{displayName}</p>
            <p className="text-[10px] text-teal-500/70 font-bold uppercase tracking-wider">Plan Pro</p>
          </div>
        </div>
      </div>
    </header>
  )
}
