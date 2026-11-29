export type Mode = "advertiser" | "publisher";
export type User = {
  id: string;
  displayName: string;
  email: string | null;
  emailVerified: boolean;
  telegramUsername: string | null;
  avatarUrl: string | null;
  activeMode: Mode;
  plan: "free" | "premium";
  referralCode: string;
  hasPassword: boolean;
};
export type AuthTokens = {
  access_token: string;
  refresh_token: string;
  expires_in: number;
  token_type: "bearer";
  role: Mode | null;
  is_new?: boolean;
};
export type Wallet = { deposited: number; earned: number; held: number; withdrawable: number; total: number };
export type LedgerEntry = {
  id: string;
  kind: "deposit" | "campaign_funding" | "campaign_refund" | "earning" | "withdrawal" | "exchange" | "referral" | "premium";
  label: string;
  amount: number;
  createdAt: string;
};
export type Creative = {
  id: string;
  text: string;
  imageUrl: string | null;
  buttonLabel: string;
  active: boolean;
  impressions: number;
  clicks: number;
};
export type CampaignFormat = "channel" | "interstitial";
export type CampaignStatus = "active" | "paused" | "stopped";
export type Campaign = {
  id: string;
  name: string;
  format: CampaignFormat;
  status: CampaignStatus;
  destinationUrl: string;
  languages: string[];
  categories: string[];
  cpm: number;
  cpc: number;
  budget: number;
  spent: number;
  impressions: number;
  clicks: number;
  creatives: Creative[];
  createdAt: string;
};
export type ChannelStatus =
  | "pending_moderation"
  | "approved_not_started"
  | "building_trust"
  | "active"
  | "paused"
  | "suspended"
  | "rejected";
export type Channel = {
  id: string;
  title: string;
  publicLink: string;
  language: string;
  category: string;
  subscribers: number;
  adsPerDay: number;
  status: ChannelStatus;
  suspendReason: "bot_not_admin" | "below_min_subscribers" | null;
  trustEndsAt: string | null;
  earned: number;
  views: number;
  createdAt: string;
};
export type ChannelStats = { days: { date: string; views: number; earned: number }[] };
export type MiniApp = {
  id: string;
  name: string;
  url: string;
  sdkKey: string;
  status: "active" | "pending_moderation" | "paused";
  impressions: number;
  earned: number;
  createdAt: string;
};
export type Deposit = {
  id: string;
  method: "crypto" | "mobile_money";
  network: string | null;
  amount: number;
  status: "awaiting_confirmation" | "confirmed" | "failed";
  createdAt: string;
};
export type Withdrawal = {
  id: string;
  method: "mobile_money" | "usdt";
  amount: number;
  status: "pending" | "approved" | "paid" | "rejected";
  createdAt: string;
};
export type DepositAddress = { network: string; address: string; memo: string | null; minAmount: number };
export type ExchangeQuote = { rate: number; feePercent: number; usd: number; fcfa: number };
export type Notification = { id: string; title: string; body: string; read: boolean; createdAt: string };
export type Stats = { impressions7d: number; clicks7d: number; spent7d: number; earned7d: number };
export type Referrals = { code: string; count: number; earned: number; ratePercent: number };
