import { Sidebar } from '@/components/layout/sidebar'
import { MobileNav } from '@/components/layout/mobile-nav'

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="app-hud flex min-h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col min-h-screen pb-20 md:pb-0 md:ml-64">{children}</div>
      <MobileNav />
    </div>
  )
}
