import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BadgeCheck, BarChart3, Check, Megaphone, MousePointer2, Percent, Radio, Send, Smartphone, Users, Wallet, Zap } from "lucide-react";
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
      <section className="relative mx-auto grid max-w-6xl items-center gap-12 overflow-hidden px-5 pt-12 pb-16 lg:grid-cols-[1.08fr_0.92fr] lg:pt-20">
        <div className="pointer-events-none absolute -left-32 top-10 -z-10 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute right-0 top-0 -z-10 h-80 w-80 rounded-full bg-magenta/10 blur-3xl" />
        <div className="text-center lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1.5 text-[12px] font-semibold text-primary"><span className="h-1.5 w-1.5 rounded-full bg-primary" />{t("landing.badge")}</span>
          <h1 className="mt-6 font-display text-[40px] font-bold leading-[1.04] tracking-[-0.045em] sm:text-[58px] lg:text-[64px]">{t("landing.title")}</h1>
          <p className="mx-auto mt-6 max-w-xl text-[16px] leading-relaxed text-muted-foreground lg:mx-0">{t("landing.subtitle")}</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
            <Link to="/login" search={{ role: "advertiser" }} className="pressable inline-flex min-h-12 items-center justify-center gap-2 rounded-xl gradient-brand px-6 font-semibold text-primary-foreground shadow-lg shadow-primary/30"><Megaphone className="h-4 w-4" />{t("landing.ctaAdvertiser")}<ArrowRight className="h-4 w-4" /></Link>
            <Link to="/login" search={{ role: "publisher" }} className="pressable inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-border bg-surface px-6 font-semibold"><Radio className="h-4 w-4 text-magenta" />{t("landing.ctaPublisher")}</Link>
          </div>
          <div className="mt-7 flex flex-wrap justify-center gap-x-5 gap-y-2 text-[12px] text-subtle lg:justify-start">
            {["Sans carte bancaire", "Un seul portefeuille", "FR · EN"].map((x) => <span key={x} className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-success" />{x}</span>)}
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-md lg:mx-0">
          <div className="dot-grid absolute -inset-8 -z-10 opacity-40" />
          <div className="rotate-2 rounded-[32px] border border-border bg-surface p-3 shadow-2xl shadow-primary/10">
            <div className="rounded-[24px] bg-background p-4">
              <div className="flex items-center gap-3 border-b border-border pb-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl gradient-brand"><Send className="h-5 w-5 text-primary-foreground" /></span>
                <div><p className="text-[14px] font-bold">Crypto Afrique FR</p><p className="text-[11px] text-subtle">4 210 abonnés</p></div>
                <span className="ml-auto rounded-full bg-success/10 px-2 py-1 text-[10px] font-semibold text-success">En ligne</span>
              </div>
              <div className="py-5">
                <div className="ml-auto max-w-[90%] rounded-3xl rounded-br-md bg-primary/15 p-4">
                  <div className="mb-3 flex items-center gap-2 text-[11px] font-semibold text-primary"><BadgeCheck className="h-4 w-4" />Message sponsorisé</div>
                  <p className="text-[15px] font-semibold leading-relaxed">Kinz Pay arrive 🚀<br /><span className="font-normal text-muted-foreground">Paie et reçois en USDT en 2 clics, directement dans Telegram.</span></p>
                  <button className="mt-4 w-full rounded-xl bg-primary py-2.5 text-[12px] font-bold text-primary-foreground">Ouvrir l'application</button>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {([[BarChart3, "8 540", "vues"], [MousePointer2, "312", "clics"], [Zap, "3,65 %", "CTR"]] as const).map(([Icon, value, label]) => <div key={label} className="rounded-2xl bg-surface p-3 text-center"><Icon className="mx-auto h-4 w-4 text-magenta" /><p className="num mt-2 text-[14px] font-bold">{value}</p><p className="text-[10px] text-subtle">{label}</p></div>)}
              </div>
            </div>
          </div>
          <div className="absolute -bottom-5 -left-4 -rotate-3 rounded-2xl border border-border bg-surface-elevated px-4 py-3 shadow-xl"><p className="text-[10px] uppercase tracking-wider text-subtle">Gains éditeur</p><p className="num mt-0.5 font-display text-[22px] font-bold text-success">+$14,20</p></div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-3 px-5 sm:grid-cols-3">
        {([[Percent, "share"], [Users, "min"], [Zap, "speed"]] as const).map(([Icon, k]) => (
          <div key={k} className="surface-highlight flex items-center gap-4 rounded-3xl border border-border bg-surface p-5">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10"><Icon className="h-5 w-5 text-primary" /></span>
            <div><p className="num font-display text-[28px] font-bold">{t(`landing.${k}`)}</p><p className="text-[13px] text-subtle">{t(`landing.${k}Label`)}</p></div>
          </div>
        ))}
      </section>

      <section className="mx-auto mt-20 max-w-6xl px-5">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary">Simple par design</p>
        <h2 className="mt-2 font-display text-[30px] font-bold tracking-tight sm:text-[36px]">{t("landing.howTitle")}</h2>
        <div className="mt-7 grid gap-4 md:grid-cols-2">
          {(["adv", "pub"] as const).map((p) => (
            <div key={p} className="surface-highlight rounded-[28px] border border-border bg-surface p-6 sm:p-7">
              <div className="flex items-center justify-between"><p className={`inline-flex rounded-xl px-3 py-1.5 text-[12px] font-bold ${p === "adv" ? "gradient-brand text-primary-foreground" : "gradient-magenta text-magenta-foreground"}`}>{t(`landing.${p}`)}</p>{p === "adv" ? <Megaphone className="h-6 w-6 text-primary" /> : <Radio className="h-6 w-6 text-magenta" />}</div>
              <ol className="mt-6 space-y-5">
                {steps(p).map((s, i) => <li key={i} className="flex gap-4 text-[14px]"><span className="num flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-border bg-background font-bold text-primary">{i + 1}</span><span className="pt-1 leading-relaxed text-muted-foreground">{s}</span></li>)}
              </ol>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-20 max-w-6xl px-5">
        <h2 className="font-display text-[30px] font-bold tracking-tight sm:text-[36px]">{t("landing.formatsTitle")}</h2>
        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {([[Radio, "post"], [Smartphone, "inter"], [Wallet, "pay"]] as const).map(([Icon, k], i) => (
            <div key={k} className="card-hover surface-highlight rounded-[28px] border border-border bg-surface p-6">
              <div className="flex items-center justify-between"><span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10"><Icon className="h-5 w-5 text-primary" /></span><span className="num font-display text-[13px] text-subtle">0{i + 1}</span></div>
              <h3 className="mt-5 text-[18px] font-bold">{t(`landing.${k}Title`)}</h3><p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">{t(`landing.${k}Desc`)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-20 max-w-3xl px-5">
        <h2 className="font-display text-[30px] font-bold tracking-tight">{t("landing.faqTitle")}</h2>
        <div className="mt-6 space-y-3">{[1, 2, 3, 4].map((n) => <details key={n} className="group rounded-2xl border border-border bg-surface p-5"><summary className="cursor-pointer list-none font-semibold">{t(`landing.q${n}`)}</summary><p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">{t(`landing.a${n}`)}</p></details>)}</div>
      </section>

      <section className="mx-auto mt-20 max-w-6xl px-5">
        <div className="hero-panel rounded-[32px] p-8 text-center text-primary-foreground sm:p-12">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] opacity-80">AdsKinz · Telegram</p><h2 className="mt-3 font-display text-[32px] font-bold sm:text-[40px]">{t("landing.finalTitle")}</h2>
          <Link to="/login" className="pressable mt-7 inline-flex min-h-12 items-center gap-2 rounded-xl bg-background px-6 font-semibold text-foreground">{t("landing.finalCta")}<ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>
    </PublicShell>
  );
}
