import { createFileRoute, Link } from "@tanstack/react-router";
import { Megaphone, Radio, Smartphone, Wallet, Zap, Users, Percent } from "lucide-react";
import { PublicShell, seo } from "@/components/public/PublicShell";
import { useT } from "@/i18n";

export const Route = createFileRoute("/")({
  head: () => seo("AdsKinz — Ta pub dans les chaînes Telegram", "Lance une campagne dans les chaînes et Mini Apps Telegram en 3 minutes, ou monétise ton audience dès 500 abonnés."),
  component: Landing,
});

function Landing() {
  const { t } = useT();
  const steps = (p: "adv" | "pub") => [1, 2, 3].map((n) => t(`landing.${p}${n}`));
  return (
    <PublicShell>
      <section className="mx-auto max-w-4xl px-5 pt-10 pb-16 text-center">
        <span className="inline-block rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[12px] font-semibold text-primary">{t("landing.badge")}</span>
        <h1 className="mt-5 font-display text-[36px] font-bold leading-tight tracking-tight sm:text-[56px]">{t("landing.title")}</h1>
        <p className="mx-auto mt-5 max-w-2xl text-[16px] text-muted-foreground">{t("landing.subtitle")}</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link to="/login" search={{ role: "advertiser" }} className="pressable inline-flex min-h-12 items-center justify-center gap-2 rounded-xl gradient-brand px-6 font-semibold text-primary-foreground shadow-lg shadow-primary/30"><Megaphone className="h-4 w-4" />{t("landing.ctaAdvertiser")}</Link>
          <Link to="/login" search={{ role: "publisher" }} className="pressable inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-border bg-surface px-6 font-semibold"><Radio className="h-4 w-4" />{t("landing.ctaPublisher")}</Link>
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl gap-3 px-5 sm:grid-cols-3">
        {([[Percent, "share"], [Users, "min"], [Zap, "speed"]] as const).map(([Icon, k]) => (
          <div key={k} className="rounded-2xl border border-border bg-surface p-5">
            <Icon className="h-5 w-5 text-primary" />
            <p className="num mt-3 font-display text-[28px] font-bold">{t(`landing.${k}`)}</p>
            <p className="text-[13px] text-subtle">{t(`landing.${k}Label`)}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto mt-16 max-w-5xl px-5">
        <h2 className="font-display text-[28px] font-bold tracking-tight">{t("landing.howTitle")}</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {(["adv", "pub"] as const).map((p) => (
            <div key={p} className="rounded-3xl border border-border bg-surface p-6">
              <p className={`inline-block rounded-lg px-2 py-1 text-[12px] font-bold ${p === "adv" ? "gradient-brand text-primary-foreground" : "gradient-magenta text-magenta-foreground"}`}>{t(`landing.${p}`)}</p>
              <ol className="mt-4 space-y-3">
                {steps(p).map((s, i) => (
                  <li key={i} className="flex gap-3 text-[14px]"><span className="num flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-background font-bold text-primary">{i + 1}</span><span className="pt-1 text-muted-foreground">{s}</span></li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-5xl px-5">
        <h2 className="font-display text-[28px] font-bold tracking-tight">{t("landing.formatsTitle")}</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {([[Radio, "post"], [Smartphone, "inter"], [Wallet, "pay"]] as const).map(([Icon, k]) => (
            <div key={k} className="card-hover rounded-3xl border border-border bg-surface p-6">
              <Icon className="h-6 w-6 text-primary" />
              <h3 className="mt-4 text-[17px] font-bold">{t(`landing.${k}Title`)}</h3>
              <p className="mt-2 text-[14px] text-muted-foreground">{t(`landing.${k}Desc`)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-3xl px-5">
        <h2 className="font-display text-[28px] font-bold tracking-tight">{t("landing.faqTitle")}</h2>
        <div className="mt-6 space-y-3">
          {[1, 2, 3, 4].map((n) => (
            <details key={n} className="group rounded-2xl border border-border bg-surface p-5">
              <summary className="cursor-pointer list-none font-semibold">{t(`landing.q${n}`)}</summary>
              <p className="mt-3 text-[14px] text-muted-foreground">{t(`landing.a${n}`)}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-4xl px-5">
        <div className="rounded-3xl gradient-brand p-8 text-center text-primary-foreground sm:p-12">
          <h2 className="font-display text-[28px] font-bold">{t("landing.finalTitle")}</h2>
          <Link to="/login" className="pressable mt-6 inline-flex min-h-12 items-center rounded-xl bg-background px-6 font-semibold text-foreground">{t("landing.finalCta")}</Link>
        </div>
      </section>
    </PublicShell>
  );
}
