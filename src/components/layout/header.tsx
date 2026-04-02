import { createClient } from '@/lib/supabase/server'

interface HeaderProps {
  title: string
}

export async function Header({ title }: HeaderProps) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  const email = user?.email ?? ''
  const initials = email ? email[0].toUpperCase() : '?'

  return (
    <header className="flex items-center justify-between px-6 py-4 bg-card border-b border-ghost">
      <h1 className="text-2xl font-bold font-heading text-foreground">{title}</h1>
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary to-[hsl(var(--primary-dim))] flex items-center justify-center text-primary-foreground text-sm font-semibold">
          {initials}
        </div>
      </div>
    </header>
  )
}
