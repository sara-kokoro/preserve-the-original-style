import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Plus } from "lucide-react";
import { q } from "@/hooks/use-api";
import { useAuth } from "@/lib/auth";
import { PageHeader, Section, StatCard, btnPrimary } from "@/components/app/PageHeader";
import { Q, Empty, rowCard } from "@/components/app/Q";
import { StatusBadge } from "@/components/app/StatusBadge";
import { fmtInt, fmtUsd } from "@/lib/format";

export const Route = createFileRoute("/app/")({ component: Home });

function Home() {
  const { user, activeMode } = useAuth();
  const wallet = useQuery(q.wallet);
  const adv = activeMode === "advertiser";
  const stats = useQuery(adv ? q.advStats : q.pubStats);
  const camps = useQuery({ ...q.campaigns, enabled: adv });
  const chans = useQuery({ ...q.channels, enabled: !adv });
  return (
    <div>
      <PageHeader title={`Salut ${user?.displayName ?? ""}`} subtitle={adv ? "Mode Annonceur" : "Mode Éditeur"} />
      <div className="mb-6 rounded-3xl gradient-brand p-5 text-primary-foreground">
        <p className="text-[12px] uppercase tracking-wider opacity-80">Solde total</p>
        <p className="num mt-1 font-display text-[32px] font-bold">{fmtUsd(wallet.data?.total)}</p>
        <div className="mt-3 flex gap-2">
          <Link to="/app/wallet/recharger" className="rounded-xl bg-white/20 px-3 py-2 text-[13px] font-semibold">Recharger</Link>
          <Link to="/app/wallet/retirer" className="rounded-xl bg-white/20 px-3 py-2 text-[13px] font-semibold">Retirer</Link>
        </div>
      </div>
      <Section title="7 derniers jours">
        <Q q={stats}>{(s) => (
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <StatCard label="Vues" value={fmtInt(s.impressions7d)} />
            <StatCard label="Clics" value={fmtInt(s.clicks7d)} />
            <StatCard label={adv ? "Dépensé" : "Gagné"} value={fmtUsd(adv ? s.spent7d : s.earned7d)} />
            <StatCard label="Taux de clic" value={`${s.impressions7d ? ((s.clicks7d / s.impressions7d) * 100).toFixed(2) : "0.00"} %`} />
          </div>
        )}</Q>
      </Section>
      {adv ? (
        <Section title="Mes campagnes" action={<Link to="/app/campagne">Tout voir</Link>}>
          <Q q={camps} empty={<Empty text="Aucune campagne pour l'instant." action={<Link to="/app/campagne/nouvelle" className={btnPrimary}><Plus className="h-4 w-4" />Créer une campagne</Link>} />}>
            {(cs) => <div className="space-y-2">{cs.slice(0, 3).map((c) => (
              <Link key={c.id} to="/app/campagne/$id" params={{ id: c.id }} className={rowCard}>
                <div className="min-w-0"><p className="truncate font-semibold">{c.name}</p><p className="num text-[12px] text-subtle">{fmtUsd(c.spent)} / {fmtUsd(c.budget)}</p></div>
                <StatusBadge status={c.status} />
              </Link>))}</div>}
          </Q>
        </Section>
      ) : (
        <Section title="Mes chaînes" action={<Link to="/app/gere">Tout voir</Link>}>
          <Q q={chans} empty={<Empty text="Aucune chaîne pour l'instant." action={<Link to="/app/gere/ajouter" className={btnPrimary}><Plus className="h-4 w-4" />Ajouter une chaîne</Link>} />}>
            {(cs) => <div className="space-y-2">{cs.slice(0, 3).map((c) => (
              <Link key={c.id} to="/app/gere/$id" params={{ id: c.id }} className={rowCard}>
                <div className="min-w-0"><p className="truncate font-semibold">{c.title}</p><p className="num text-[12px] text-subtle">{fmtInt(c.subscribers)} abonnés · {fmtUsd(c.earned)}</p></div>
                <StatusBadge status={c.status} />
              </Link>))}</div>}
          </Q>
        </Section>
      )}
    </div>
  );
}
