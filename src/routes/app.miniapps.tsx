import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Copy } from "lucide-react";
import { toast } from "sonner";
import { api } from "@/lib/api/endpoints";
import { q, useApiMutation } from "@/hooks/use-api";
import { PageHeader, Section, btnPrimary, inputCls } from "@/components/app/PageHeader";
import { Q, Empty, card } from "@/components/app/Q";
import { StatusBadge } from "@/components/app/StatusBadge";
import { fmtInt, fmtUsd } from "@/lib/format";

export const Route = createFileRoute("/app/miniapps")({ component: MiniApps });

function MiniApps() {
  const apps = useQuery(q.miniapps);
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");
  const create = useApiMutation(api.miniapps.create, { invalidate: [["miniapps"]], success: "Mini App ajoutée", onSuccess: () => { setName(""); setUrl(""); } });
  const copy = (s: string) => navigator.clipboard.writeText(s).then(() => toast.success("Copié"));
  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader title="Mini Apps" backTo="/app/gere" />
      <Section title="Ajouter">
        <div className={`${card} space-y-2`}>
          <input className={inputCls} placeholder="Nom" value={name} onChange={(e) => setName(e.target.value)} />
          <input className={inputCls} placeholder="https://t.me/monbot/app" value={url} onChange={(e) => setUrl(e.target.value)} />
          <button className={btnPrimary} disabled={name.trim().length < 2 || !url.startsWith("https://") || create.isPending} onClick={() => create.mutate({ name: name.trim(), url: url.trim() })}>Ajouter</button>
          <p className="text-[12px] text-subtle">Ensuite intègre le SDK : <Link to="/docs/sdk" className="text-primary">voir la doc</Link>.</p>
        </div>
      </Section>
      <Q q={apps} empty={<Empty text="Aucune Mini App." />}>
        {(ms) => <div className="space-y-2">{ms.map((m) => (
          <div key={m.id} className={card}>
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2">
              <p className="truncate font-semibold">{m.name}</p><StatusBadge status={m.status} />
            </div>
            <p className="num mt-1 text-[12px] text-subtle">{fmtInt(m.impressions)} vues · {fmtUsd(m.earned)}</p>
            <button onClick={() => copy(m.sdkKey)} className="pressable mt-2 flex w-full items-center gap-2 rounded-xl bg-background px-3 py-2 text-left font-mono text-[12px]">
              <span className="min-w-0 flex-1 truncate">{m.sdkKey}</span><Copy className="h-4 w-4 shrink-0" />
            </button>
          </div>))}</div>}
      </Q>
    </div>
  );
}
