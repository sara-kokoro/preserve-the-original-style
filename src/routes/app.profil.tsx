import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { Copy, Crown, LogOut } from "lucide-react";
import { toast } from "sonner";
import { api } from "@/lib/api/endpoints";
import { q, useApiMutation } from "@/hooks/use-api";
import { meKey, useAuth } from "@/lib/auth";
import { useT } from "@/i18n";
import { PageHeader, Section, btnGhost, btnPrimary, inputCls } from "@/components/app/PageHeader";
import { Q, card } from "@/components/app/Q";
import { fmtUsd } from "@/lib/format";

export const Route = createFileRoute("/app/profil")({ component: Profile });

function Profile() {
  const { user, logout } = useAuth();
  const { lang, setLang } = useT();
  const navigate = useNavigate();
  const qc = useQueryClient();
  const refs = useQuery(q.referrals);
  const [name, setName] = useState(user?.displayName ?? "");
  const [pw, setPw] = useState("");
  const save = useApiMutation((n: string) => api.auth.updateMe({ display_name: n }), { success: "Profil enregistré", onSuccess: (u) => qc.setQueryData(meKey, u) });
  const pass = useApiMutation((p: string) => api.auth.changePassword({ new_password: p }), { success: "Mot de passe changé", onSuccess: () => setPw("") });
  const prem = useApiMutation(api.account.buyPremium, { invalidate: [["wallet"], [...meKey]], success: "Bienvenue en Premium" });
  if (!user) return null;
  const link = `${import.meta.env["VITE_APP_URL"] ?? window.location.origin}/login?ref=${user.referralCode}`;
  return (
    <div className="mx-auto max-w-2xl">
      <PageHeader title="Profil" subtitle={user.email ?? (user.telegramUsername ? `@${user.telegramUsername}` : "")} />
      <Section title="Compte">
        <div className={`${card} space-y-2`}>
          <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-2">
            <input aria-label="Nom affiché" className={inputCls} value={name} onChange={(e) => setName(e.target.value)} />
            <button className={btnPrimary} disabled={name.trim().length < 2 || save.isPending} onClick={() => save.mutate(name.trim())}>OK</button>
          </div>
          <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-2">
            <input type="password" aria-label="Nouveau mot de passe" placeholder="Nouveau mot de passe" className={inputCls} value={pw} onChange={(e) => setPw(e.target.value)} />
            <button className={btnGhost} disabled={pw.length < 8 || pass.isPending} onClick={() => pass.mutate(pw)}>Changer</button>
          </div>
          <div className="flex gap-2 pt-1">{(["fr", "en"] as const).map((l) => <button key={l} onClick={() => setLang(l)} className={l === lang ? btnPrimary : btnGhost}>{l.toUpperCase()}</button>)}</div>
        </div>
      </Section>
      <Section title="Premium">
        <div className={card}>
          {user.plan === "premium" ? <p className="flex items-center gap-2 font-semibold text-primary"><Crown className="h-4 w-4" />Tu es Premium.</p> : (
            <>
              <p className="text-[13px] text-muted-foreground">Priorité de diffusion et support prioritaire pour 9,99 $ / mois, pris sur ton solde.</p>
              <button className={`${btnPrimary} mt-3`} disabled={prem.isPending} onClick={() => prem.mutate(undefined)}><Crown className="h-4 w-4" />Passer Premium</button>
            </>
          )}
        </div>
      </Section>
      <Section title="Parrainage">
        <Q q={refs}>{(r) => (
          <div className={`${card} space-y-2`}>
            <p className="text-[13px] text-muted-foreground">Gagne {r.ratePercent} % sur l'activité de tes filleuls. {r.count} filleuls · <span className="num">{fmtUsd(r.earned)}</span> gagnés.</p>
            <button onClick={() => navigator.clipboard.writeText(link).then(() => toast.success("Lien copié"))} className="pressable flex w-full items-center gap-2 rounded-xl bg-background px-3 py-2 text-left font-mono text-[12px]">
              <span className="min-w-0 flex-1 truncate">{link}</span><Copy className="h-4 w-4 shrink-0" />
            </button>
          </div>
        )}</Q>
      </Section>
      <button className={`${btnGhost} w-full text-danger`} onClick={() => { logout(); navigate({ to: "/" }); }}><LogOut className="h-4 w-4" />Se déconnecter</button>
    </div>
  );
}
