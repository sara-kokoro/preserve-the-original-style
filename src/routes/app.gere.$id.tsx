import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api/endpoints";
import { q, useApiMutation } from "@/hooks/use-api";
import { PageHeader, Section, StatCard, btnGhost, btnPrimary } from "@/components/app/PageHeader";
import { Q, card } from "@/components/app/Q";
import { StatusBadge } from "@/components/app/StatusBadge";
import { fmtDate, fmtInt, fmtUsd } from "@/lib/format";
import { LIMITS, POSTING_BOT, categoryLabel, languageLabel } from "@/lib/constants";
import type { Channel } from "@/lib/api/types";

export const Route = createFileRoute("/app/gere/$id")({ component: Detail });

function Detail() {
  const { id } = Route.useParams();
  const c = useQuery(q.channel(id));
  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader title={c.data?.title ?? "Chaîne"} backTo="/app/gere" action={c.data && <StatusBadge status={c.data.status} />} />
      <Q q={c}>{(d) => <Body c={d} />}</Q>
    </div>
  );
}

function Body({ c }: { c: Channel }) {
  const inv = [["channel", c.id], ["channels"]];
  const stats = useQuery(q.channelStats(c.id));
  const start = useApiMutation(() => api.channels.start(c.id), { invalidate: inv, success: "Diffusion démarrée" });
  const pause = useApiMutation((p: boolean) => api.channels.setPaused(c.id, p), { invalidate: inv });
  const upd = useApiMutation((n: number) => api.channels.update(c.id, { adsPerDay: n }), { invalidate: inv, success: "Enregistré" });
  const max = Math.max(1, ...(stats.data?.days.map((d) => d.views) ?? [1]));
  return (
    <>
      {c.status === "suspended" && (
        <div className="mb-4 rounded-2xl border border-danger/30 bg-danger/10 p-4 text-[13px]">
          {c.suspendReason === "bot_not_admin" ? `@${POSTING_BOT} n'est plus administrateur. Remets-le admin pour relancer les annonces.` : `Ta chaîne est passée sous ${LIMITS.minChannelSubscribers} abonnés.`}
        </div>
      )}
      {c.status === "pending_moderation" && <p className={`${card} mb-4 text-[13px] text-muted-foreground`}>Notre équipe vérifie ta chaîne. Tu recevras une notification sous 24 h.</p>}
      {c.status === "building_trust" && c.trustEndsAt && <p className={`${card} mb-4 text-[13px] text-muted-foreground`}>Période de confiance jusqu'au {fmtDate(c.trustEndsAt)} : les gains sont versés à la fin.</p>}
      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Abonnés" value={fmtInt(c.subscribers)} />
        <StatCard label="Vues" value={fmtInt(c.views)} />
        <StatCard label="Gagné" value={fmtUsd(c.earned)} />
        <StatCard label="Pubs / jour" value={String(c.adsPerDay)} />
      </div>
      <Section title="14 derniers jours">
        <Q q={stats}>{(s) => (
          <div className={`${card} flex h-32 items-end gap-1`}>
            {s.days.map((d) => <div key={d.date} title={`${fmtDate(d.date, "dd/MM")} · ${fmtInt(d.views)} vues`} className="flex-1 rounded-t bg-primary/70" style={{ height: `${(d.views / max) * 100}%` }} />)}
          </div>
        )}</Q>
      </Section>
      <Section title="Réglages">
        <div className={`${card} space-y-3`}>
          <p className="text-[13px] text-muted-foreground">{languageLabel(c.language)} · {categoryLabel(c.category)}</p>
          <div className="flex gap-2">{Array.from({ length: LIMITS.maxAdsPerDay }, (_, i) => i + 1).map((n) => (
            <button key={n} onClick={() => upd.mutate(n)} className={n === c.adsPerDay ? btnPrimary : btnGhost}>{n}/jour</button>
          ))}</div>
          {c.status === "approved_not_started" && <button className={`${btnPrimary} w-full`} onClick={() => start.mutate(undefined)}>Démarrer la diffusion</button>}
          {c.status === "active" && <button className={`${btnGhost} w-full`} onClick={() => pause.mutate(true)}>Mettre en pause</button>}
          {c.status === "paused" && <button className={`${btnPrimary} w-full`} onClick={() => pause.mutate(false)}>Reprendre</button>}
        </div>
      </Section>
    </>
  );
}
