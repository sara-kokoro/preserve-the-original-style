import { Link, useRouterState } from "@tanstack/react-router";
import { LifeBuoy } from "lucide-react";
import { useT } from "@/i18n";
import { useAuth } from "@/lib/auth";
import type { Mode } from "@/lib/api/types";
import { Logo } from "./Logo";
import { NAV, isActive } from "./nav";

export function Sidebar({ onWrongMode }: { onWrongMode: (m: Mode, to: string) => void }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { t } = useT();
  const { activeMode } = useAuth();
  const items = [...NAV, { to: "/app/aide", key: "nav.help", icon: LifeBuoy }];
  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-60 flex-col border-r border-border bg-surface/60 p-4 lg:flex">
      <Link to={"/app" as string} className="mb-8 px-2"><Logo /></Link>
      <ul className="flex flex-col gap-1">
        {items.map(({ to, key, icon: Icon, ...rest }) => {
          const mode = "mode" in rest ? rest.mode : undefined;
          const active = isActive(to, pathname);
          const off = mode && mode !== activeMode;
          return (
            <li key={to}>
              <Link
                to={to}
                onClick={(e) => {
                  if (off && mode) {
                    e.preventDefault();
                    onWrongMode(mode, to);
                  }
                }}
                className={`pressable flex min-h-11 items-center gap-3 rounded-xl px-3 text-[14px] font-semibold ${active ? "gradient-brand text-primary-foreground" : "text-muted-foreground hover:bg-surface-hover"} ${off ? "opacity-45" : ""}`}
              >
                <Icon className="h-[18px] w-[18px]" /> {t(key)}
              </Link>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
