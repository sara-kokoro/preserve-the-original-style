import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { api } from "@/lib/api/endpoints";
import { q, useApiMutation } from "@/hooks/use-api";
import { PageHeader, btnGhost, btnPrimary, inputCls } from "@/components/app/PageHeader";
import { card } from "@/components/app/Q";
import { fmtUsd } from "@/lib/format";

export const Route = createFileRoute("/app/wallet/retirer")({ component: Withdraw });

function Withdraw() {
  const navigate = useNavigate();
  const w = useQuery(q.wallet);
  const [method, setMethod] = useState<"mobile_money" | "usdt">("mobile_money");
  const [amount, setAmount] = useState("");
  const [dest, setDest] = useState("");
  const max = w.data?.withdrawable ?? 0;
  const n = Number(amount);
  const wd = useApiMutation(api.wallet.withdraw, { invalidate: [["wallet"], ["withdrawals"], ["wallet", "ledger"]], success: "Demande de retrait envoyée", onSuccess: () => navigate({ to: "/app/wallet/historique" }) });
  const ok = n >= 5 && n <= max && dest.trim().length >= 8;
  return (
    <div className="mx-auto max-w-xl space-y-4">
      <PageHeader title="Retirer" backTo="/app/wallet" />
      <div className="grid grid-cols-2 gap-2">
        <button onClick={() => setMethod("mobile_money")} className={method === "mobile_money" ? btnPrimary : btnGhost}>Mobile Money</button>
        <button onClick={() => setMethod("usdt")} className={method === "usdt" ? btnPrimary : btnGhost}>USDT (TRC20)</button>
      </div>
      <div className={`${card} space-y-3`}>
        <p className="text-[13px] text-muted-foreground">Retirable : <b className="num text-foreground">{fmtUsd(max)}</b></p>
        <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-2">
          <input type="number" aria-label="Montant" className={`${inputCls} num`} placeholder="Montant en $" value={amount} onChange={(e) => setAmount(e.target.value)} />
          <button className={btnGhost} onClick={() => setAmount(String(max))}>Max</button>
        </div>
        <input className={inputCls} placeholder={method === "usdt" ? "Adresse USDT TRC20" : "Numéro Mobile Money"} value={dest} onChange={(e) => setDest(e.target.value)} />
        {n > max && <p className="text-[12px] text-danger">Montant supérieur au solde retirable.</p>}
        <p className="text-[12px] text-subtle">Minimum 5 $. Traitement sous 48 h.</p>
      </div>
      <button className={`${btnPrimary} w-full`} disabled={!ok || wd.isPending} onClick={() => wd.mutate({ method, amount: n, destination: dest.trim(), ...(method === "usdt" ? { network: "trc20" } : {}) })}>Demander le retrait</button>
    </div>
  );
}
