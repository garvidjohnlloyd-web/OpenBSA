type ProgressRingProps = { value: number; size?: number; stroke?: number; label?: string; light?: boolean };
export default function ProgressRing({ value, size = 118, stroke = 9, label = 'overall', light = false }: ProgressRingProps) {
  const radius = (size - stroke) / 2;
  const circumference = radius * 2 * Math.PI;
  return <div className="relative shrink-0" style={{ width: size, height: size }}>
    <svg width={size} height={size} className="-rotate-90">
      <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={light ? 'hsl(var(--sidebar-accent))' : 'hsl(var(--muted))'} strokeWidth={stroke} />
      <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="hsl(var(--sidebar-primary))" strokeWidth={stroke} strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={circumference - (value / 100) * circumference} />
    </svg>
    <div className="absolute inset-0 grid place-items-center text-center">
      <div><strong className={light ? 'font-serif text-3xl text-sidebar-foreground' : 'font-serif text-3xl'}>{value}%</strong><span className={light ? 'block font-mono text-[8px] uppercase tracking-[.14em] text-sidebar-foreground/55' : 'block font-mono text-[8px] uppercase tracking-[.14em] text-muted-foreground'}>{label}</span></div>
    </div>
  </div>;
}