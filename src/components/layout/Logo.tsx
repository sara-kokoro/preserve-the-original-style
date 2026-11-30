export function Logo({ size = 28 }: { size?: number }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span className="flex items-center justify-center rounded-xl gradient-brand font-display font-bold text-primary-foreground" style={{ width: size, height: size, fontSize: size * 0.5 }}>K</span>
      <span className="font-display text-[18px] font-bold tracking-tight">Ads<span className="text-gradient-brand">Kinz</span></span>
    </span>
  );
}
