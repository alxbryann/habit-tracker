'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { cn } from '@/lib/utils'
import { MaterialSymbol } from '@/components/ui/material-symbol'

const navItems = [
  { href: '/dashboard', icon: 'dashboard' as const, label: 'Dashboard' },
  { href: '/habits', icon: 'event_repeat' as const, label: 'Hábitos' },
  { href: '/stats', icon: 'leaderboard' as const, label: 'Estadísticas' },
  { href: '/settings', icon: 'settings' as const, label: 'Configuración' },
]

export function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const supabase = createClient()

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/login')
    router.refresh()
  }

  return (
    <aside className="glass-sidebar hidden md:flex flex-col w-64 h-screen fixed left-0 top-0 z-30 p-8 space-y-8">
      <div className="px-2">
        <Link href="/dashboard" className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-md bg-teal-500/20 border border-teal-500/30 flex items-center justify-center shadow-[0_0_15px_rgba(45,212,191,0.3)]">
            <MaterialSymbol name="check_circle" className="text-teal-400 text-xl" filled />
          </div>
          <span className="font-display font-bold text-lg tracking-tight text-white">Habit Tracker</span>
        </Link>
      </div>

      <nav className="flex-1 space-y-2">
        {navItems.map(({ href, icon, label }) => {
          const active = pathname === href || pathname.startsWith(href + '/')
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex items-center gap-3 px-5 py-3 rounded-full text-sm font-semibold transition-all',
                active
                  ? 'active-nav-beam bg-teal-500/10 text-teal-300 shadow-[0_0_20px_rgba(45,212,191,0.1)]'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              )}
            >
              <MaterialSymbol
                name={icon}
                className={cn('text-xl', active && 'text-teal-400')}
                filled={active}
              />
              {label}
            </Link>
          )
        })}
      </nav>

      <div className="pt-6 border-t border-white/5">
        <button
          type="button"
          onClick={handleLogout}
          className="flex items-center gap-3 px-5 py-3 w-full text-left text-sm text-slate-500 hover:text-[#fb7185] transition-colors rounded-full hover:bg-white/5"
        >
          <MaterialSymbol name="logout" className="text-xl" />
          Cerrar sesión
        </button>
      </div>
    </aside>
  )
}
