import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Plus } from "lucide-react";
import { q } from "@/hooks/use-api";
import { PageHeader, Section, btnGhost, btnPrimary } from "@/components/app/PageHeader";
import { Q, Empty, rowCard } from "@/components/app/Q";
import { StatusBadge } from "@/components/app/StatusBadge";
import { fmtInt, fmtUsd } from "@/lib/format";

export const Route = createFileRoute("/app/gere/")({ component: List });

function List() {
  const chans = useQuery(q.channels);
  const apps = useQuery(q.miniapps);
  return (
    <div>
      <PageHeader title="Mes supports" action={<Link to="/app/gere/ajouter" className={btnPrimary}><Plus className="h-4 w-4" />Chaîne</Link>} />
      <Section title="Chaînes Telegram">
        <Q q={chans} empty={<Empty text="Ajoute ta chaîne (500 abonnés minimum) pour gagner 55 % des revenus." />}>
          {(cs) => <div className="space-y-2">{cs.map((c) => (
            <Link key={c.id} to="/app/gere/$id" params={{ id: c.id }} className={rowCard}>
              <div className="min-w-0"><p className="truncate font-semibold">{c.title}</p><p className="num text-[12px] text-subtle">{fmtInt(c.subscribers)} abonnés · {fmtUsd(c.earned)} gagnés</p></div>
              <StatusBadge status={c.status} />
            </Link>))}</div>}
        </Q>
      </Section>
      <Section title="Mini Apps" action={<Link to="/app/miniapps">Gérer</Link>}>
        <Q q={apps} empty={<Empty text="Monétise ta Mini App avec le SDK Kinz-ID." action={<Link to="/app/miniapps" className={btnGhost}>Ajouter une Mini App</Link>} />}>
          {(ms) => <div className="space-y-2">{ms.map((m) => (
            <Link key={m.id} to="/app/miniapps" className={rowCard}>
              <div className="min-w-0"><p className="truncate font-semibold">{m.name}</p><p className="num text-[12px] text-subtle">{fmtInt(m.impressions)} vues · {fmtUsd(m.earned)}</p></div>
              <StatusBadge status={m.status} />
            </Link>))}</div>}
        </Q>
      </Section>
    </div>
  );
}
