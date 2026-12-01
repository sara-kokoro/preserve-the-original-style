import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Logo } from "@/components/layout/Logo";
import { useT } from "@/i18n";

export function PublicShell({ children }: { children: ReactNode }) {
  const { t, lang, setLang } = useT();
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-4">
        <Link to="/"><Logo /></Link>
        <div className="flex items-center gap-2">
          <button onClick={() => setLang(lang === "fr" ? "en" : "fr")} className="pressable h-10 rounded-xl bg-surface px-3 text-[12px] font-bold uppercase text-muted-foreground">{lang === "fr" ? "EN" : "FR"}</button>
          <Link to="/login" className="pressable inline-flex h-10 items-center rounded-xl gradient-brand px-4 text-[13px] font-semibold text-primary-foreground">{t("landing.login")}</Link>
        </div>
      </header>
      <main>{children}</main>
      <footer className="mx-auto mt-16 flex max-w-6xl flex-wrap items-center justify-between gap-3 border-t border-border px-5 py-8 text-[13px] text-subtle">
        <span>{t("landing.footer")}</span>
        <nav className="flex gap-4">
          <Link to="/legal/terms" className="hover:text-foreground">{t("landing.terms")}</Link>
          <Link to="/legal/privacy" className="hover:text-foreground">{t("landing.privacy")}</Link>
          <Link to="/docs/sdk" className="hover:text-foreground">{t("landing.sdk")}</Link>
        </nav>
      </footer>
    </div>
  );
}

export function seo(title: string, description: string) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
