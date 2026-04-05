import { Skeleton } from '@/components/ui/skeleton'

export function HudPageHeaderSkeleton() {
  return (
    <header className="px-6 md:px-12 py-8 border-b border-white/5 space-y-3">
      <Skeleton className="h-3 w-24 rounded-full" />
      <Skeleton className="h-9 md:h-11 w-[min(100%,20rem)] rounded-lg" />
      <Skeleton className="h-4 w-full max-w-xl rounded-md" />
      <Skeleton className="h-4 w-full max-w-lg rounded-md hidden sm:block" />
    </header>
  )
}

export function DashboardHeaderSkeleton() {
  return (
    <header className="h-28 flex items-center justify-between px-6 md:px-12 relative z-20">
      <div className="space-y-3">
        <Skeleton className="h-3 w-40 rounded-full" />
        <Skeleton className="h-9 md:h-10 w-56 md:w-72 rounded-lg" />
      </div>
      <div className="flex items-center gap-4 md:gap-6">
        <Skeleton className="w-11 h-11 md:w-12 md:h-12 rounded-xl" />
        <Skeleton className="h-12 w-36 md:w-44 rounded-2xl" />
      </div>
    </header>
  )
}

export function HudHabitRowSkeleton() {
  return (
    <div className="magic-habit-card rounded-2xl p-5 flex items-center gap-4">
      <Skeleton className="w-1.5 h-12 rounded-full flex-shrink-0" />
      <Skeleton className="w-14 h-14 rounded-2xl flex-shrink-0" />
      <div className="flex-1 space-y-2 min-w-0">
        <Skeleton className="h-5 w-[min(100%,14rem)] rounded-md" />
        <Skeleton className="h-3 w-[min(100%,10rem)] rounded-full" />
      </div>
      <Skeleton className="h-10 w-28 rounded-xl flex-shrink-0 hidden sm:block" />
      <Skeleton className="h-10 w-10 rounded-xl flex-shrink-0" />
    </div>
  )
}

export function HabitsToolbarSkeleton() {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 px-6 md:px-12 py-6 border-b border-white/5">
      <Skeleton className="h-8 w-40 rounded-lg" />
      <Skeleton className="h-11 w-full sm:w-40 rounded-full" />
    </div>
  )
}

export function DashboardPageSkeleton() {
  return (
    <main className="flex-1 min-h-screen overflow-auto">
      <DashboardHeaderSkeleton />
      <div className="p-6 md:p-12 max-w-[1440px] mx-auto space-y-10 md:space-y-12">
        <section className="grid grid-cols-12 gap-6 items-stretch">
          <div className="col-span-12 md:col-span-7 bento-card rounded-[2rem] p-6 md:p-10 flex flex-col sm:flex-row items-center gap-8 md:gap-10">
            <Skeleton className="w-40 h-40 md:w-48 md:h-48 rounded-full flex-shrink-0" />
            <div className="space-y-4 flex-1 w-full">
              <Skeleton className="h-8 w-3/4 max-w-xs mx-auto sm:mx-0 rounded-lg" />
              <Skeleton className="h-4 w-full max-w-sm mx-auto sm:mx-0 rounded-md" />
              <Skeleton className="h-4 w-full max-w-xs mx-auto sm:mx-0 rounded-md" />
              <div className="flex gap-2 justify-center sm:justify-start pt-1">
                <Skeleton className="h-2 w-2 rounded-full" />
                <Skeleton className="h-2 w-2 rounded-full" />
                <Skeleton className="h-2 w-2 rounded-full" />
              </div>
            </div>
          </div>
          <div className="col-span-12 md:col-span-5 grid grid-rows-2 gap-6">
            <div className="bento-card rounded-3xl p-6 md:p-8 flex items-center justify-between gap-4">
              <div className="space-y-3 flex-1">
                <Skeleton className="h-3 w-28 rounded-full" />
                <Skeleton className="h-12 w-32 rounded-lg" />
                <div className="flex gap-1 pt-2">
                  <Skeleton className="h-1 w-8 rounded-full" />
                  <Skeleton className="h-1 w-4 rounded-full" />
                </div>
              </div>
              <Skeleton className="w-14 h-14 md:w-16 md:h-16 rounded-2xl flex-shrink-0" />
            </div>
            <div className="bento-card rounded-3xl p-6 md:p-8 space-y-4">
              <div className="flex justify-between gap-4">
                <div className="space-y-2 flex-1">
                  <Skeleton className="h-3 w-24 rounded-full" />
                  <Skeleton className="h-10 w-20 rounded-lg" />
                </div>
                <Skeleton className="w-8 h-8 rounded-lg flex-shrink-0" />
              </div>
              <Skeleton className="h-2 w-full rounded-full" />
            </div>
          </div>
        </section>

        <section className="space-y-6 md:space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <Skeleton className="h-8 w-48 rounded-lg" />
              <Skeleton className="h-4 w-56 rounded-md" />
            </div>
            <Skeleton className="h-11 w-full sm:w-36 rounded-full" />
          </div>
          <div className="grid grid-cols-1 gap-4">
            {[1, 2, 3].map(i => (
              <HudHabitRowSkeleton key={i} />
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-8 md:pb-12">
          <div className="lg:col-span-2 bento-card p-8 md:p-10 rounded-[2.5rem] space-y-4">
            <Skeleton className="h-8 w-40 rounded-lg" />
            <Skeleton className="h-4 w-full max-w-md rounded-md" />
            <Skeleton className="h-4 w-full max-w-sm rounded-md" />
            <Skeleton className="h-11 w-44 rounded-xl mt-4" />
          </div>
          <div className="bento-card p-8 md:p-10 rounded-[2.5rem] space-y-4">
            <div className="flex justify-between">
              <Skeleton className="h-7 w-32 rounded-lg" />
              <Skeleton className="w-10 h-10 rounded-lg" />
            </div>
            <Skeleton className="h-16 w-full rounded-lg" />
            <Skeleton className="h-1 w-24 rounded-full mt-4" />
          </div>
        </section>
      </div>
    </main>
  )
}

export function StatsPageSkeleton() {
  return (
    <div className="flex-1 overflow-auto min-h-screen">
      <HudPageHeaderSkeleton />
      <div className="p-6 md:p-12 max-w-[1440px] mx-auto space-y-8 md:space-y-10 pb-16 md:pb-12">
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="bento-card rounded-3xl p-6 md:p-8 min-h-[140px] border border-white/[0.07] flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <Skeleton className="h-3 w-24 rounded-full" />
                <Skeleton className="h-10 w-16 rounded-lg" />
              </div>
              <Skeleton className="w-12 h-12 rounded-2xl self-end" />
            </div>
          ))}
        </section>
        <section className="bento-card rounded-[2rem] p-6 md:p-10 border border-white/[0.07] space-y-6">
          <div className="space-y-2">
            <Skeleton className="h-3 w-32 rounded-full" />
            <Skeleton className="h-8 w-64 max-w-full rounded-lg" />
            <Skeleton className="h-4 w-48 rounded-md" />
          </div>
          <Skeleton className="h-[240px] md:h-[280px] w-full rounded-2xl" />
        </section>
        <section className="space-y-4">
          <div className="space-y-2">
            <Skeleton className="h-3 w-20 rounded-full" />
            <Skeleton className="h-8 w-56 rounded-lg" />
            <Skeleton className="h-4 w-72 max-w-full rounded-md" />
          </div>
          <div className="grid gap-3">
            {[1, 2, 3].map(i => (
              <div
                key={i}
                className="magic-habit-card rounded-2xl px-5 py-4 flex items-center gap-4 border border-white/[0.06]"
              >
                <Skeleton className="w-1.5 h-10 rounded-full" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-5 w-40 rounded-md" />
                  <Skeleton className="h-3 w-52 max-w-full rounded-full" />
                </div>
                <Skeleton className="h-10 w-16 rounded-xl flex-shrink-0" />
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}

export function HabitFormCardSkeleton() {
  return (
    <div className="bento-card rounded-[1.75rem] p-6 md:p-10 border border-white/[0.07] space-y-6">
      {[1, 2, 3].map(i => (
        <div key={i} className="rounded-[1.25rem] border border-white/[0.08] bg-white/[0.02] p-5 md:p-6 space-y-4">
          <Skeleton className="h-3 w-28 rounded-full" />
          <Skeleton className="h-6 w-48 max-w-full rounded-lg" />
          <Skeleton className="h-4 w-full max-w-md rounded-md" />
          <Skeleton className="h-11 w-full rounded-xl" />
          {i === 1 ? <Skeleton className="h-11 w-full rounded-xl" /> : null}
        </div>
      ))}
      <div className="flex flex-col sm:flex-row gap-3 pt-2">
        <Skeleton className="h-11 flex-1 rounded-full" />
        <Skeleton className="h-11 w-full sm:w-32 rounded-full" />
      </div>
    </div>
  )
}

export function SettingsPageSkeleton() {
  return (
    <div className="flex-1 overflow-auto min-h-screen">
      <HudPageHeaderSkeleton />
      <div className="p-6 md:px-12 max-w-lg space-y-4">
        <div className="bento-card rounded-2xl border border-white/[0.07] p-6 space-y-4">
          <Skeleton className="h-5 w-32 rounded-md" />
          <Skeleton className="h-4 w-full rounded-md" />
          <Skeleton className="h-11 w-full rounded-xl mt-4" />
        </div>
      </div>
    </div>
  )
}

export function HabitsListPageSkeleton() {
  return (
    <div className="flex-1 overflow-auto min-h-screen">
      <HabitsToolbarSkeleton />
      <div className="p-6 md:px-12 md:pb-12 space-y-4">
        {[1, 2, 3, 4].map(i => (
          <HudHabitRowSkeleton key={i} />
        ))}
      </div>
    </div>
  )
}

export function HabitEditorPageSkeleton() {
  return (
    <div className="flex-1 overflow-auto min-h-screen">
      <HudPageHeaderSkeleton />
      <div className="p-6 md:p-12 max-w-2xl">
        <HabitFormCardSkeleton />
      </div>
    </div>
  )
}
