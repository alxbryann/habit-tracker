'use client'

import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { LogOut, User } from 'lucide-react'
import { HudPageHeader } from '@/components/layout/hud-page-header'

export default function SettingsPage() {
  const router = useRouter()
  const supabase = createClient()

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/login')
    router.refresh()
  }

  return (
    <div className="flex-1 overflow-auto min-h-screen">
      <HudPageHeader eyebrow="Preferencias" title="Configuración" subtitle="Sesión y cuenta en el panel HUD." />
      <div className="p-6 md:px-12 max-w-lg space-y-4">
        <Card className="bento-card border-0 shadow-none rounded-2xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base font-display text-white">
              <User className="w-5 h-5 text-teal-400" /> Cuenta
            </CardTitle>
            <CardDescription className="text-slate-500">Gestiona tu sesión</CardDescription>
          </CardHeader>
          <CardContent>
            <Button
              variant="destructive"
              onClick={handleLogout}
              className="w-full bg-[#fb7185]/20 text-[#fb7185] hover:bg-[#fb7185]/30 border border-[#fb7185]/30"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Cerrar sesión
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
