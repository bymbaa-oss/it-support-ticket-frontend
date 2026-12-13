export function BrandMark({ size = 54 }: { size?: number }) {
  const icon = Math.round(size * 0.57)
  return (
    <span
      className={size < 40 ? 'brand-mark brand-mark--sm' : 'brand-mark'}
      style={{ width: size, height: size, borderRadius: size < 40 ? 9 : 13 }}
      aria-hidden
    >
      <svg width={icon} height={icon} viewBox="0 0 24 24" fill="none" stroke="#f5f5ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m3 9 4.5 4.5L15 6" />
        <path d="m9 15 3 3L21 8" />
      </svg>
    </span>
  )
}
