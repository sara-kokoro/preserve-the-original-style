import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutGrid,
  Megaphone,
  Radio,
  User,
  Wallet,
  type LucideIcon,
} from "lucide-react";

interface NavItem {
  to: string;
  label: string;
  icon: LucideIcon;
}

const items: NavItem[] = [
  { to: "/", label: "Accueil", icon: LayoutGrid },
  { to: "/campagne", label: "Campagne", icon: Megaphone },
  { to: "/gere", label: "Géré", icon: Radio },
  { to: "/wallet", label: "Wallet", icon: Wallet },
  { to: "/profil", label: "Profil", icon: User },
];

export function BottomNav() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <nav
      className="glass fixed inset-x-0 bottom-0 z-40 rounded-t-3xl shadow-2xl shadow-black/50"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <ul className="flex items-stretch justify-around px-2 pt-2 pb-2">
        {items.map(({ to, label, icon: Icon }) => {
          const active = to === "/" ? pathname === "/" : pathname.startsWith(to);
          return (
            <li key={to} className="flex-1">
              <Link
                to={to}
                className="pressable group relative flex flex-col items-center gap-1 rounded-2xl px-1 py-1.5"
              >
                <span
                  className={`flex h-9 w-12 items-center justify-center rounded-xl transition-all ${
                    active
                      ? "gradient-brand text-primary-foreground shadow-lg shadow-primary/30"
                      : "text-subtle"
                  }`}
                >
                  <Icon className="h-[18px] w-[18px]" strokeWidth={active ? 2.4 : 1.9} />
                </span>
                <span
                  className={`max-w-full truncate text-[10px] font-semibold tracking-tight transition-colors ${
                    active ? "text-foreground" : "text-subtle"
                  }`}
                >
                  {label}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
