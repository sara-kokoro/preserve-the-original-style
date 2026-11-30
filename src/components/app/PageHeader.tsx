import { Link } from "@tanstack/react-router";
import { ChevronLeft } from "lucide-react";
import type { ReactNode } from "react";

export function PageHeader({ title, subtitle, backTo, action }: { title: string; subtitle?: string; backTo?: string; action?: ReactNode }) {
  return (
    <div className="mb-5 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
      <div className="flex min-w-0 items-center gap-2">
        {backTo && (
          <Link to={backTo} aria-label="Retour" className="pressable flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-surface text-muted-foreground">
            <ChevronLeft className="h-5 w-5" />
          </Link>
        )}
        <div className="min-w-0">
          <h1 className="truncate font-display text-[22px] font-bold tracking-tight">{title}</h1>
          {subtitle && <p className="truncate text-[13px] text-subtle">{subtitle}</p>}
        </div>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function Section({ title, action, children }: { title: string; action?: ReactNode; children: ReactNode }) {
  return (
    <section className="mb-6">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 className="text-[16px] font-bold tracking-tight">{title}</h2>
        {action && <div className="shrink-0 text-[13px] font-medium text-primary">{action}</div>}
      </div>
      {children}
    </section>
  );
}

export function ErrorCard({ onRetry, message }: { onRetry: () => void; message?: string }) {
  return (
    <div className="rounded-2xl border border-danger/30 bg-danger/10 p-4 text-[13px]">
      <p>{message ?? "Impossible de charger cette section."}</p>
      <button onClick={onRetry} className="pressable mt-2 font-semibold text-primary">Réessayer</button>
    </div>
  );
}

export function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-4">
      <p className="text-[11px] uppercase tracking-wider text-subtle">{label}</p>
      <p className="num mt-1 font-display text-[20px] font-bold">{value}</p>
    </div>
  );
}

export const btnPrimary = "pressable inline-flex min-h-11 items-center justify-center gap-2 rounded-xl gradient-brand px-4 text-[14px] font-semibold text-primary-foreground shadow-lg shadow-primary/25 disabled:opacity-50";
export const btnGhost = "pressable inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-border bg-surface px-4 text-[14px] font-semibold text-foreground disabled:opacity-50";
export const inputCls = "h-11 w-full rounded-xl border border-border bg-surface px-3 text-[15px] text-foreground outline-hidden placeholder:text-subtle focus:border-primary";
