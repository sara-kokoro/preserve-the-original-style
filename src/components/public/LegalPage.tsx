import { Link } from "@tanstack/react-router";
import { ChevronLeft } from "lucide-react";
import { PublicShell } from "./PublicShell";

const SECTIONS = {
  terms: {
    title: "Conditions d'utilisation",
    note: "Texte provisoire, en attente de validation juridique.",
    items: [
      ["Le service", "AdsKinz met en relation des annonceurs avec des chaînes et Mini Apps Telegram. Les annonceurs financent leurs campagnes ; les éditeurs perçoivent des gains selon l'activité publicitaire de leurs supports."],
      ["Compte et rôles", "Un seul compte permet d'être annonceur et éditeur, avec un portefeuille unique. Tu peux changer de mode à tout moment sans perdre ton solde ni tes données."],
      ["Campagnes", "Le contenu publicitaire doit être licite et conforme aux règles de Telegram. Les budgets de campagne sont isolés : une campagne ne dépense jamais plus que son budget. À l'arrêt définitif, le reste du budget est remboursé."],
      ["Chaînes et Mini Apps", "Une chaîne doit compter au moins 500 abonnés et ajouter @adskinzbot comme administrateur. La diffusion démarre après validation et une période de confiance de 72 heures."],
      ["Paiements", "Recharges en crypto (USDT, BTC) ou Mobile Money, retraits en FCFA ou USDT après validation. AdsKinz n'est pas une banque : les soldes servent uniquement au service."],
    ],
  },
  privacy: {
    title: "Confidentialité",
    note: "Texte provisoire, en attente de validation juridique.",
    items: [
      ["Données collectées", "Ton email, ton nom affiché, ton identifiant Telegram et les informations de paiement nécessaires au service. Aucun mot de passe Telegram ne transite par AdsKinz."],
      ["Utilisation", "Ces données servent à gérer ton compte, tes campagnes, tes chaînes, tes paiements et tes notifications. Elles ne sont jamais revendues."],
      ["Partage", "Uniquement avec les prestataires techniques nécessaires (hébergement, paiement, Telegram). Les créatifs et statistiques agrégées sont visibles par les éditeurs concernés."],
      ["Conservation et droits", "Tu peux modifier tes informations dans les paramètres, exporter tes historiques et demander la suppression de ton compte en contactant l'assistance."],
    ],
  },
} as const;

export function LegalPage({ kind }: { kind: keyof typeof SECTIONS }) {
  const s = SECTIONS[kind];
  return (
    <PublicShell>
      <article className="mx-auto max-w-3xl px-5 pt-6">
        <Link to="/" className="inline-flex items-center gap-1 text-[13px] font-semibold text-primary"><ChevronLeft className="h-4 w-4" />AdsKinz</Link>
        <h1 className="mt-4 font-display text-[30px] font-bold tracking-tight">{s.title}</h1>
        <p className="mt-2 text-[12px] text-subtle">{s.note}</p>
        <div className="mt-8 space-y-6">
          {s.items.map(([h, body]) => (
            <section key={h}>
              <h2 className="text-[17px] font-bold">{h}</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{body}</p>
            </section>
          ))}
        </div>
      </article>
    </PublicShell>
  );
}
