import { cn } from '@/lib/utils'

type MaterialSymbolProps = {
  name: string
  className?: string
  filled?: boolean
  weight?: number
}

/**
 * Material Symbols Outlined — requires ligatures ("liga") + icon font on this element
 * (body uses DM Sans, so font-family must win here).
 */
export function MaterialSymbol({ name, className, filled, weight = 400 }: MaterialSymbolProps) {
  const fontVariationSettings = `"FILL" ${filled ? 1 : 0}, "wght" ${weight}, "GRAD" 0, "opsz" 24`

  return (
    <span className={cn('material-symbols-outlined', className)} style={{ fontVariationSettings }}>
      {name}
    </span>
  )
}
