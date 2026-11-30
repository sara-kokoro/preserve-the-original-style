// Mock backend. Only src/lib/api/endpoints.ts imports this file.
import { ApiError } from "./client";
import type {
  AuthTokens, Campaign, Channel, ChannelStats, Creative, Deposit, LedgerEntry, MiniApp, Mode,
  Notification, Referrals, Stats, User, Wallet, Withdrawal,
} from "./types";

type DB = {
  user: User | null;
  pendingEmail: string | null;
  deposited: number;
  earned: number;
  held: number;
  campaigns: Campaign[];
  channels: Channel[];
  miniapps: MiniApp[];
  ledger: LedgerEntry[];
  deposits: Deposit[];
  withdrawals: Withdrawal[];
  notifications: Notification[];
};
const KEY = "adskinz.mockdb";
const now = () => new Date().toISOString();
const ago = (h: number) => new Date(Date.now() - h * 3600_000).toISOString();
const id = () => Math.random().toString(36).slice(2, 10);

function seed(): DB {
  return {
    user: null,
    pendingEmail: null,
    deposited: 40,
    earned: 18.75,
    held: 0,
    campaigns: [
      {
        id: "c1", name: "Lancement Kinz Pay", format: "channel", status: "active",
        destinationUrl: "https://t.me/kinzpay", languages: ["fr"], categories: ["crypto"], cpm: 1.1, cpc: 0.01,
        budget: 25, spent: 9.4, impressions: 8540, clicks: 312, createdAt: ago(60),
        creatives: [
          { id: "k1", text: "<b>Kinz Pay</b> arrive 🚀\nPaie et reçois en USDT en 2 clics.", imageUrl: null, buttonLabel: "Ouvrir", active: true, impressions: 5200, clicks: 201 },
          { id: "k2", text: "Fini les frais cachés. <i>Essaie Kinz Pay.</i>", imageUrl: null, buttonLabel: "En savoir plus", active: true, impressions: 3340, clicks: 111 },
        ],
      },
      {
        id: "c2", name: "Jeu Mini App — saison 2", format: "interstitial", status: "active",
        destinationUrl: "https://t.me/minigame_bot", languages: ["fr", "en"], categories: ["gaming"], cpm: 1.4, cpc: 0.02,
        budget: 0, spent: 0, impressions: 0, clicks: 0, createdAt: ago(5),
        creatives: [{ id: "k3", text: "Nouvelle saison, nouveaux lots 🎮", imageUrl: null, buttonLabel: "Jouer", active: true, impressions: 0, clicks: 0 }],
      },
    ],
    channels: [
      { id: "ch1", title: "Crypto Afrique FR", publicLink: "https://t.me/cryptoafriquefr", language: "fr", category: "crypto", subscribers: 4210, adsPerDay: 3, status: "active", suspendReason: null, trustEndsAt: null, earned: 14.2, views: 12900, createdAt: ago(400) },
      { id: "ch2", title: "Tech Abidjan", publicLink: "https://t.me/techabidjan", language: "fr", category: "tech", subscribers: 820, adsPerDay: 1, status: "approved_not_started", suspendReason: null, trustEndsAt: null, earned: 0, views: 0, createdAt: ago(30) },
    ],
    miniapps: [],
    ledger: [
      { id: "l1", kind: "deposit", label: "Recharge USDT · TON", amount: 50, createdAt: ago(70) },
      { id: "l2", kind: "campaign_funding", label: "Campagne « Lancement Kinz Pay »", amount: -25, createdAt: ago(60) },
      { id: "l3", kind: "earning", label: "Gains · Crypto Afrique FR", amount: 14.2, createdAt: ago(10) },
      { id: "l4", kind: "referral", label: "Bonus de parrainage", amount: 4.55, createdAt: ago(3) },
    ],
    deposits: [{ id: "d1", method: "crypto", network: "ton", amount: 50, status: "confirmed", createdAt: ago(70) }],
    withdrawals: [],
    notifications: [
      { id: "n1", title: "Chaîne validée", body: "« Tech Abidjan » est validée. Clique sur Démarrer pour recevoir des annonces.", read: false, createdAt: ago(2) },
      { id: "n2", title: "Campagne sans budget", body: "« Jeu Mini App — saison 2 » attend du budget pour diffuser.", read: false, createdAt: ago(5) },
    ],
  };
}

let db: DB | null = null;
function load(): DB {
  if (db) return db;
  try {
    const raw = typeof window !== "undefined" ? window.localStorage.getItem(KEY) : null;
    db = raw ? (JSON.parse(raw) as DB) : seed();
  } catch {
    db = seed();
  }
  return db;
}
function save() {
  if (typeof window !== "undefined" && db) window.localStorage.setItem(KEY, JSON.stringify(db));
}
async function delay<T>(fn: () => T): Promise<T> {
  await new Promise((r) => setTimeout(r, 300 + Math.random() * 500));
  const out = fn();
  save();
  return structuredClone(out);
}
const tokens = (role: Mode | null, isNew = false): AuthTokens => ({
  access_token: "mock-access", refresh_token: "mock-refresh", expires_in: 3600, token_type: "bearer", role, is_new: isNew,
});
function wallet(d: DB): Wallet {
  const withdrawable = Math.max(0, d.earned - d.held);
  return { deposited: d.deposited, earned: d.earned, held: d.held, withdrawable, total: d.deposited + d.earned };
}
function spend(d: DB, amount: number) {
  if (d.deposited + d.earned - d.held < amount) throw new ApiError(400, "insufficient_balance", "Insufficient balance");
  const fromDep = Math.min(d.deposited, amount);
  d.deposited -= fromDep;
  d.earned -= amount - fromDep;
}
function requireUser(d: DB): User {
  if (!d.user) throw new ApiError(401, "unauthorized", "Not authenticated");
  return d.user;
}
function newUser(partial: Partial<User>): User {
  return {
    id: id(), displayName: "Djame", email: null, emailVerified: false, telegramUsername: null, avatarUrl: null,
    activeMode: "advertiser", plan: "free", referralCode: "KINZ" + id().slice(0, 4).toUpperCase(), hasPassword: false, ...partial,
  };
}
const findCampaign = (d: DB, cid: string) => {
  const c = d.campaigns.find((x) => x.id === cid);
  if (!c) throw new ApiError(404, "not_found", "Campaign not found");
  return c;
};
const findChannel = (d: DB, cid: string) => {
  const c = d.channels.find((x) => x.id === cid);
  if (!c) throw new ApiError(404, "not_found", "Channel not found");
  return c;
};

export const mocks = {
  register: (b: { email: string; password: string; display_name: string; role: Mode }) =>
    delay(() => {
      const d = load();
      d.user = newUser({ email: b.email, displayName: b.display_name, activeMode: b.role, hasPassword: true });
      d.pendingEmail = b.email;
      return { email: b.email };
    }),
  verifyEmail: (b: { email: string; code: string }) =>
    delay(() => {
      const d = load();
      if (b.code !== "123456") throw new ApiError(400, "invalid_code", "Invalid code");
      d.user ??= newUser({ email: b.email, hasPassword: true });
      d.user.emailVerified = true;
      return tokens(d.user.activeMode);
    }),
  resendCode: () => delay(() => ({ ok: true })),
  login: (b: { email: string; password: string }) =>
    delay(() => {
      const d = load();
      if (b.password.length < 8) throw new ApiError(401, "invalid_credentials", "Invalid credentials");
      d.user = d.user?.email === b.email ? d.user : newUser({ email: b.email, emailVerified: true, hasPassword: true, displayName: b.email.split("@")[0] ?? "Moi" });
      return tokens(d.user.activeMode);
    }),
  telegram: (b: Record<string, string | number>) =>
    delay(() => {
      const d = load();
      const role = b["role"] === "advertiser" || b["role"] === "publisher" ? (b["role"] as Mode) : null;
      const isNew = !d.user;
      if (isNew && !role) throw new ApiError(409, "role_required", "Role required");
      d.user ??= newUser({ telegramUsername: String(b["username"] ?? "djame"), displayName: String(b["first_name"] ?? "Djame"), activeMode: role ?? "advertiser" });
      return tokens(d.user.activeMode, isNew);
    }),
  me: () => delay(() => requireUser(load())),
  updateMe: (b: { display_name?: string; active_mode?: Mode }) =>
    delay(() => {
      const u = requireUser(load());
      if (b.display_name) u.displayName = b.display_name;
      if (b.active_mode) u.activeMode = b.active_mode;
      return u;
    }),
  changePassword: (b: { new_password: string }) =>
    delay(() => {
      if (b.new_password.length < 8) throw new ApiError(422, "validation_error", "Too short");
      requireUser(load()).hasPassword = true;
      return { ok: true };
    }),
  logout: () => {
    const d = load();
    d.user = null;
    save();
  },

  wallet: () => delay(() => wallet(load())),
  ledger: () => delay(() => [...load().ledger].sort((a, b) => b.createdAt.localeCompare(a.createdAt))),
  deposits: () => delay(() => load().deposits),
  withdrawals: () => delay(() => load().withdrawals),
  depositAddress: (network: string) =>
    delay(() => ({
      network,
      address:
        network === "btc" ? "bc1qkinz7d4x0m3h2l8w9v6t5r4e3q2p1o0n9m8l7k"
        : network === "trc20" ? "TKinzAds8sQ3m2nP5vL7xW9yR4tH6jF1dC"
        : network === "bnb" ? "0x7A1e3b5C9d2F4a6B8c0D1e3F5a7B9c1D3e5F7a9B"
        : "UQAdsKinz_9xY3mP7nL2vW8tR5qH1jF6dC4bA0zE",
      memo: network === "ton" ? "AK-48213" : null,
      minAmount: network === "trc20" ? 10 : network === "btc" ? 20 : 5,
    })),
  mobileMoneyDeposit: (b: { amount_fcfa: number; country: string; phone: string }) =>
    delay(() => {
      const d = load();
      const usd = b.amount_fcfa / 600;
      const dep: Deposit = { id: id(), method: "mobile_money", network: null, amount: usd, status: "confirmed", createdAt: now() };
      d.deposits.unshift(dep);
      d.deposited += usd;
      d.ledger.unshift({ id: id(), kind: "deposit", label: `Recharge Mobile Money · ${b.country}`, amount: usd, createdAt: now() });
      return dep;
    }),
  exchangeQuote: (usd: number) => delay(() => ({ rate: 600, feePercent: 2, usd, fcfa: Math.floor(usd * 600 * 0.98) })),
  withdraw: (b: { method: "mobile_money" | "usdt"; amount: number; destination: string; network?: string }) =>
    delay(() => {
      const d = load();
      if (b.amount < 5) throw new ApiError(400, "amount_too_low", "Amount too low");
      if (b.amount > wallet(d).withdrawable) throw new ApiError(400, "insufficient_balance", "Insufficient balance");
      d.held += b.amount;
      const w: Withdrawal = { id: id(), method: b.method, amount: b.amount, status: "pending", createdAt: now() };
      d.withdrawals.unshift(w);
      d.ledger.unshift({ id: id(), kind: "withdrawal", label: b.method === "usdt" ? "Retrait USDT" : "Retrait Mobile Money", amount: -b.amount, createdAt: now() });
      return w;
    }),

  campaigns: () => delay(() => load().campaigns),
  campaign: (cid: string) => delay(() => findCampaign(load(), cid)),
  createCampaign: (b: {
    name: string; format: Campaign["format"]; destinationUrl: string; languages: string[]; categories: string[];
    cpm: number; cpc: number; creatives: { text: string; buttonLabel: string; imageUrl: string | null }[];
  }) =>
    delay(() => {
      const d = load();
      const c: Campaign = {
        id: id(), name: b.name, format: b.format, status: "active", destinationUrl: b.destinationUrl,
        languages: b.languages, categories: b.categories, cpm: b.cpm, cpc: b.cpc, budget: 0, spent: 0,
        impressions: 0, clicks: 0, createdAt: now(),
        creatives: b.creatives.map((k) => ({ ...k, id: id(), active: true, impressions: 0, clicks: 0 })),
      };
      d.campaigns.unshift(c);
      return c;
    }),
  fundCampaign: (cid: string, amount: number) =>
    delay(() => {
      const d = load();
      if (amount < 10) throw new ApiError(400, "amount_too_low", "Minimum is $10");
      const c = findCampaign(d, cid);
      spend(d, amount);
      c.budget += amount;
      d.ledger.unshift({ id: id(), kind: "campaign_funding", label: `Campagne « ${c.name} »`, amount: -amount, createdAt: now() });
      return c;
    }),
  setCampaignStatus: (cid: string, status: Campaign["status"]) =>
    delay(() => {
      const d = load();
      const c = findCampaign(d, cid);
      if (status === "stopped" && c.status !== "stopped") {
        const rest = c.budget - c.spent;
        if (rest > 0) {
          d.deposited += rest;
          c.budget = c.spent;
          d.ledger.unshift({ id: id(), kind: "campaign_refund", label: `Remboursement « ${c.name} »`, amount: rest, createdAt: now() });
        }
      }
      c.status = status;
      return c;
    }),
  addCreative: (cid: string, b: { text: string; buttonLabel: string; imageUrl: string | null }) =>
    delay(() => {
      const c = findCampaign(load(), cid);
      if (c.creatives.length >= 6) throw new ApiError(400, "validation_error", "Max 6 creatives");
      const k: Creative = { ...b, id: id(), active: true, impressions: 0, clicks: 0 };
      c.creatives.push(k);
      return k;
    }),
  updateCreative: (cid: string, kid: string, b: { active: boolean }) =>
    delay(() => {
      const k = findCampaign(load(), cid).creatives.find((x) => x.id === kid);
      if (!k) throw new ApiError(404, "not_found", "Creative not found");
      k.active = b.active;
      return k;
    }),
  deleteCreative: (cid: string, kid: string) =>
    delay(() => {
      const c = findCampaign(load(), cid);
      c.creatives = c.creatives.filter((x) => x.id !== kid);
      return { ok: true };
    }),
  generateText: (b: { prompt: string }) =>
    delay(() => ({
      text: `<b>${b.prompt.slice(0, 40) || "Ton offre"}</b> 🚀\nRejoins des milliers d'utilisateurs Telegram. <i>Offre limitée.</i>`,
    })),

  channels: () => delay(() => load().channels),
  channel: (cid: string) => delay(() => findChannel(load(), cid)),
  channelStats: (cid: string) =>
    delay((): ChannelStats => {
      const c = findChannel(load(), cid);
      const base = c.views / 14;
      return {
        days: Array.from({ length: 14 }, (_, i) => {
          const v = Math.round(base * (0.6 + ((i * 37) % 10) / 12));
          return { date: new Date(Date.now() - (13 - i) * 86400_000).toISOString(), views: v, earned: (v / 1000) * 1.1 * 0.55 };
        }),
      };
    }),
  createChannel: (b: { publicLink: string; title: string; language: string; category: string; adsPerDay: number }) =>
    delay(() => {
      const d = load();
      if (b.publicLink.includes("small")) throw new ApiError(400, "not_enough_subscribers", "Not enough subscribers");
      if (b.publicLink.includes("nobot")) throw new ApiError(400, "bot_not_admin", "Bot not admin");
      const c: Channel = {
        ...b, id: id(), subscribers: 1240, status: "pending_moderation", suspendReason: null, trustEndsAt: null,
        earned: 0, views: 0, createdAt: now(),
      };
      d.channels.unshift(c);
      return c;
    }),
  startChannel: (cid: string) =>
    delay(() => {
      const c = findChannel(load(), cid);
      c.status = "building_trust";
      c.trustEndsAt = new Date(Date.now() + 72 * 3600_000).toISOString();
      return c;
    }),
  setChannelPaused: (cid: string, paused: boolean) =>
    delay(() => {
      const c = findChannel(load(), cid);
      c.status = paused ? "paused" : "active";
      return c;
    }),
  updateChannel: (cid: string, b: { adsPerDay: number }) =>
    delay(() => {
      const c = findChannel(load(), cid);
      c.adsPerDay = b.adsPerDay;
      return c;
    }),

  miniapps: () => delay(() => load().miniapps),
  miniapp: (mid: string) =>
    delay(() => {
      const m = load().miniapps.find((x) => x.id === mid);
      if (!m) throw new ApiError(404, "not_found", "Mini App not found");
      return m;
    }),
  createMiniapp: (b: { name: string; url: string }) =>
    delay(() => {
      const m: MiniApp = { ...b, id: id(), sdkKey: "kz_live_" + id() + id(), status: "active", impressions: 0, earned: 0, createdAt: now() };
      load().miniapps.unshift(m);
      return m;
    }),

  advertiserStats: () =>
    delay((): Stats => {
      const d = load();
      return {
        impressions7d: d.campaigns.reduce((s, c) => s + c.impressions, 0),
        clicks7d: d.campaigns.reduce((s, c) => s + c.clicks, 0),
        spent7d: d.campaigns.reduce((s, c) => s + c.spent, 0),
        earned7d: 0,
      };
    }),
  publisherStats: () =>
    delay((): Stats => {
      const d = load();
      return { impressions7d: d.channels.reduce((s, c) => s + c.views, 0), clicks7d: 0, spent7d: 0, earned7d: d.channels.reduce((s, c) => s + c.earned, 0) };
    }),
  notifications: () => delay(() => load().notifications),
  markNotificationsRead: () =>
    delay(() => {
      load().notifications.forEach((n) => (n.read = true));
      return { ok: true };
    }),
  referrals: () =>
    delay((): Referrals => ({ code: requireUser(load()).referralCode, count: 3, earned: 4.55, ratePercent: 5 })),
  buyPremium: () =>
    delay(() => {
      const d = load();
      spend(d, 9.99);
      requireUser(d).plan = "premium";
      d.ledger.unshift({ id: id(), kind: "premium", label: "Abonnement Premium", amount: -9.99, createdAt: now() });
      return { ok: true };
    }),
};
