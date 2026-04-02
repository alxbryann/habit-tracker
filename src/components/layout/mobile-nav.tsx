'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { MaterialSymbol } from '@/components/ui/material-symbol'

const navItems = [
  { href: '/dashboard', icon: 'dashboard' as const, label: 'Inicio' },
  { href: '/habits', icon: 'event_repeat' as const, label: 'Hábitos' },
  { href: '/stats', icon: 'leaderboard' as const, label: 'Stats' },
  { href: '/settings', icon: 'settings' as const, label: 'Ajustes' },
]

export function MobileNav() {
  const pathname = usePathname()

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 glass-sidebar border-t border-white/5 border-r-0 px-2 py-2 safe-area-pb">
      <div className="flex items-center justify-around">
        {navItems.map(({ href, icon, label }) => {
          const active = pathname === href || pathname.startsWith(href + '/')
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex flex-col items-center gap-0.5 px-3 py-2 rounded-xl text-[10px] font-semibold transition-colors min-w-[4rem]',
                active ? 'text-teal-400 bg-teal-500/10' : 'text-slate-500'
              )}
            >
              <MaterialSymbol name={icon} className="text-xl" filled={active} />
              {label}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
