import { Headphones } from "lucide-react";

export function AssistanceButton() {
  return (
    <button
      className="pressable pulse-glow fixed bottom-24 right-4 z-30 flex h-12 w-12 items-center justify-center rounded-2xl gradient-brand text-primary-foreground shadow-xl shadow-primary/30"
      aria-label="Assistance"
    >
      <Headphones className="h-5 w-5" strokeWidth={2.2} />
    </button>
  );
}
