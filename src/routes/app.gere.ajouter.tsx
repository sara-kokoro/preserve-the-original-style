import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { api } from "@/lib/api/endpoints";
import { useApiMutation } from "@/hooks/use-api";
import { PageHeader, btnPrimary, inputCls } from "@/components/app/PageHeader";
import { card } from "@/components/app/Q";
import { CATEGORIES, LANGUAGES, LIMITS, POSTING_BOT } from "@/lib/constants";

export const Route = createFileRoute("/app/gere/ajouter")({ component: Add });

function Add() {
  const navigate = useNavigate();
  const [link, setLink] = useState("");
  const [title, setTitle] = useState("");
  const [language, setLanguage] = useState("fr");
  const [category, setCategory] = useState("other");
  const [ads, setAds] = useState(2);
  const create = useApiMutation(api.channels.create, {
    invalidate: [["channels"]], success: "Chaîne envoyée en vérification",
    onSuccess: (c) => navigate({ to: "/app/gere/$id", params: { id: c.id } }),
  });
  const valid = /^(https:\/\/)?t\.me\/[A-Za-z0-9_]{4,}$/.test(link.trim()) && title.trim().length >= 2;
  return (
    <div className="mx-auto max-w-xl space-y-4">
      <PageHeader title="Ajouter une chaîne" backTo="/app/gere" />
      <ol className={`${card} list-decimal space-y-1 pl-8 text-[13px] text-muted-foreground`}>
        <li>Ta chaîne doit avoir au moins {LIMITS.minChannelSubscribers} abonnés.</li>
        <li>Ajoute <b className="text-foreground">@{POSTING_BOT}</b> comme administrateur avec le droit de publier.</li>
        <li>Remplis le formulaire ci-dessous.</li>
      </ol>
      <div className={`${card} space-y-3`}>
        <label className="block text-[13px] font-semibold">Lien public<input className={`${inputCls} mt-1`} placeholder="t.me/machaine" value={link} onChange={(e) => setLink(e.target.value)} /></label>
        <label className="block text-[13px] font-semibold">Nom<input className={`${inputCls} mt-1`} value={title} onChange={(e) => setTitle(e.target.value)} /></label>
        <div className="grid grid-cols-2 gap-2">
          <select aria-label="Langue" className={inputCls} value={language} onChange={(e) => setLanguage(e.target.value)}>{LANGUAGES.map((l) => <option key={l.code} value={l.code}>{l.label}</option>)}</select>
          <select aria-label="Thème" className={inputCls} value={category} onChange={(e) => setCategory(e.target.value)}>{CATEGORIES.map((c) => <option key={c.code} value={c.code}>{c.label}</option>)}</select>
        </div>
        <label className="block text-[13px] font-semibold">Pubs par jour : {ads}
          <input type="range" min={1} max={LIMITS.maxAdsPerDay} value={ads} onChange={(e) => setAds(Number(e.target.value))} className="mt-2 w-full accent-primary" />
        </label>
      </div>
      <button disabled={!valid || create.isPending} onClick={() => create.mutate({ publicLink: link.trim(), title: title.trim(), language, category, adsPerDay: ads })} className={`${btnPrimary} w-full`}>
        {create.isPending ? "Vérification…" : "Ajouter la chaîne"}
      </button>
    </div>
  );
}
