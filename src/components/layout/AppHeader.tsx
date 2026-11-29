import { Sparkles } from "lucide-react";

interface AppHeaderProps {
  title?: string;
}

export function AppHeader({ title = "JessiKAds" }: AppHeaderProps) {
  return (
    <header
      className="sticky top-0 z-40 flex h-12 items-center justify-center bg-background/80 backdrop-blur-xl"
      style={{ paddingTop: "env(safe-area-inset-top)" }}
    >
      <div className="flex items-center gap-1.5">
        <Sparkles className="h-4 w-4 text-magenta" fill="currentColor" />
        <h1 className="text-[15px] font-bold tracking-tight text-gradient-brand">
          {title}
        </h1>
      </div>
    </header>
  );
}
