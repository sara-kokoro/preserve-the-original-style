import { Bell, Plus, Search } from "lucide-react";

interface TopBarProps {
  balance?: string;
  plan?: "Free" | "Pro" | "Premium" | "Growth";
  avatarUrl?: string;
  userName?: string;
}

const planStyles: Record<NonNullable<TopBarProps["plan"]>, string> = {
  Free: "bg-surface-hover text-muted-foreground",
  Growth: "bg-primary text-primary-foreground",
  Pro: "gradient-magenta text-magenta-foreground",
  Premium: "gradient-brand text-primary-foreground",
};

export function TopBar({
  balance = "$0.00",
  plan = "Free",
  avatarUrl,
  userName = "Jessika",
}: TopBarProps) {
  return (
    <div className="flex items-center justify-between gap-3 px-4 py-3">
      <div className="flex items-center gap-3 min-w-0">
        <div className="relative shrink-0">
          <div className="h-11 w-11 overflow-hidden rounded-2xl gradient-brand ring-2 ring-surface">
            {avatarUrl ? (
              <img src={avatarUrl} alt="" className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-base font-bold text-primary-foreground">
                {userName.charAt(0)}
              </div>
            )}
          </div>
          <span className="absolute -bottom-1 -right-1 h-3 w-3 rounded-full bg-success ring-2 ring-background" />
        </div>
        <div className="min-w-0">
          <p className="truncate text-[11px] uppercase tracking-wider text-subtle">
            Bonjour
          </p>
          <p className="flex items-center gap-1.5 truncate text-[14px] font-semibold leading-tight">
            {userName}
            <span
              className={`rounded-md px-1.5 py-px text-[9px] font-bold uppercase tracking-wide ${planStyles[plan]}`}
            >
              {plan}
            </span>
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <button
          className="pressable flex h-10 w-10 items-center justify-center rounded-xl bg-surface text-muted-foreground hover:text-foreground"
          aria-label="Rechercher"
        >
          <Search className="h-[18px] w-[18px]" />
        </button>
        <button
          className="pressable relative flex h-10 w-10 items-center justify-center rounded-xl bg-surface text-muted-foreground hover:text-foreground"
          aria-label="Notifications"
        >
          <Bell className="h-[18px] w-[18px]" />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-magenta" />
        </button>
      </div>

      <div className="hidden">{balance}{<Plus />}</div>
    </div>
  );
}
