import type { ReactNode } from "react";
import { AppHeader } from "./AppHeader";
import { AssistanceButton } from "./AssistanceButton";
import { BottomNav } from "./BottomNav";
import { TopBar } from "./TopBar";

interface PageShellProps {
  title?: string;
  children: ReactNode;
  hideTopBar?: boolean;
}

export function PageShell({ title, children, hideTopBar }: PageShellProps) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <AppHeader title={title} />
      {!hideTopBar && <TopBar />}
      <main
        className="px-4 pt-2 animate-fade-in-up"
        style={{ paddingBottom: "calc(90px + env(safe-area-inset-bottom))" }}
      >
        {children}
      </main>
      <AssistanceButton />
      <BottomNav />
    </div>
  );
}
