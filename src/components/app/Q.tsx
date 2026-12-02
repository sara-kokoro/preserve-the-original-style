import type { UseQueryResult } from "@tanstack/react-query";
import type { ReactNode } from "react";
import { ErrorCard } from "./PageHeader";

export function Q<T>({ q, children, empty }: { q: UseQueryResult<T>; children: (d: T) => ReactNode; empty?: ReactNode }) {
  if (q.isPending) return <div className="h-24 animate-pulse rounded-2xl bg-surface" />;
  if (q.isError) return <ErrorCard onRetry={() => q.refetch()} />;
  if (empty && Array.isArray(q.data) && q.data.length === 0) return <>{empty}</>;
  return <>{children(q.data)}</>;
}

export function Empty({ text, action }: { text: string; action?: ReactNode }) {
  return (
    <div className="rounded-2xl border border-dashed border-border p-6 text-center text-[13px] text-muted-foreground">
      <p>{text}</p>
      {action && <div className="mt-3">{action}</div>}
    </div>
  );
}

export const card = "rounded-2xl border border-border bg-surface p-4";
export const rowCard = "pressable grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-2xl border border-border bg-surface p-4";
