import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Bell, Eye, EyeOff, Repeat } from "lucide-react";
import { useEffect, useState } from "react";
import { q } from "@/hooks/use-api";
import { useAuth } from "@/lib/auth";
import { fmtUsd } from "@/lib/format";
import { useAlerts } from "@/components/app/alerts";

export function TopBar({ onSwitch }: { onSwitch: () => void }) {
  const { user, activeMode } = useAuth();
  const wallet = useQuery(q.wallet);
  const alerts = useAlerts();
  const [hidden, setHidden] = useState(false);
  useEffect(() => setHidden(window.localStorage.getItem("adskinz.hideBalance") === "1"), []);
  const toggle = () => {
    window.localStorage.setItem("adskinz.hideBalance", hidden ? "0" : "1");
    setHidden(!hidden);
  };
  const name = user?.displayName ?? "…";
  return (
    <header className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-3 lg:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <Link to={"/app/profil" as string} className="h-11 w-11 shrink-0 overflow-hidden rounded-2xl gradient-brand ring-2 ring-surface">
          {user?.avatarUrl ? (
            <img src={user.avatarUrl} alt="" className="h-full w-full object-cover" />
          ) : (
            <span className="flex h-full w-full items-center justify-center font-bold text-primary-foreground">{name.charAt(0).toUpperCase()}</span>
          )}
        </Link>
        <div className="min-w-0">
          <p className="flex items-center gap-1.5 truncate text-[14px] font-semibold">
            <span className="truncate">{name}</span>
            {user?.plan === "premium" && <span className="shrink-0 rounded-md gradient-magenta px-1.5 py-px text-[9px] font-bold text-magenta-foreground">PRO</span>}
          </p>
          <button onClick={onSwitch} className="pressable mt-0.5 inline-flex items-center gap-1 rounded-md bg-surface px-1.5 py-0.5 text-[11px] font-semibold text-primary">
            <Repeat className="h-3 w-3" /> {activeMode === "advertiser" ? "Annonceur" : "Éditeur"}
          </button>
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <div className="flex h-10 items-center rounded-xl bg-surface pl-3">
          <Link to={"/app/wallet" as string} className="num text-[13px] font-bold">{hidden ? "$•••" : fmtUsd(wallet.data?.total)}</Link>
          <button onClick={toggle} aria-label={hidden ? "Afficher le solde" : "Masquer le solde"} className="flex h-10 w-9 items-center justify-center text-subtle">
            {hidden ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>
        <Link to={"/app/notifications" as string} aria-label="Notifications" className="pressable relative flex h-10 w-10 items-center justify-center rounded-xl bg-surface text-muted-foreground">
          <Bell className="h-[18px] w-[18px]" />
          {alerts.length > 0 && (
            <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-magenta px-1 text-[10px] font-bold text-magenta-foreground">{alerts.length}</span>
          )}
        </Link>
      </div>
    </header>
  );
}
