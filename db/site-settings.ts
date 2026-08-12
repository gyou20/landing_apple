import type { D1DatabaseLike } from "./content-pages";

export type SiteSeoSettings = {
  key: "global";
  title: string;
  description: string;
  canonical: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  twitterCard: "summary" | "summary_large_image";
  keywords: string;
  jsonLd: string;
  updatedAt: string;
};

const CREATE_SQL = `CREATE TABLE IF NOT EXISTS site_seo_settings (
  setting_key TEXT PRIMARY KEY NOT NULL,
  title TEXT NOT NULL DEFAULT '', description TEXT NOT NULL DEFAULT '', canonical TEXT NOT NULL DEFAULT '',
  og_title TEXT NOT NULL DEFAULT '', og_description TEXT NOT NULL DEFAULT '', og_image TEXT NOT NULL DEFAULT '',
  twitter_card TEXT NOT NULL DEFAULT 'summary_large_image', keywords TEXT NOT NULL DEFAULT '', json_ld TEXT NOT NULL DEFAULT '', updated_at TEXT NOT NULL
)`;

const DEFAULTS: SiteSeoSettings = { key: "global", title: "리뷰인하우스", description: "리뷰인하우스의 서비스와 인사이트를 소개합니다.", canonical: "/", ogTitle: "리뷰인하우스", ogDescription: "리뷰인하우스", ogImage: "/og.png", twitterCard: "summary_large_image", keywords: "리뷰인하우스", jsonLd: "", updatedAt: new Date(0).toISOString() };

async function ensure(db: D1DatabaseLike) { await db.prepare(CREATE_SQL).run(); }

export async function getSiteSeoSettings(db: D1DatabaseLike): Promise<SiteSeoSettings> {
  await ensure(db);
  const row = await db.prepare("SELECT * FROM site_seo_settings WHERE setting_key = 'global'").first<Record<string, unknown>>();
  if (!row) return DEFAULTS;
  return { key: "global", title: String(row.title ?? ""), description: String(row.description ?? ""), canonical: String(row.canonical ?? ""), ogTitle: String(row.og_title ?? ""), ogDescription: String(row.og_description ?? ""), ogImage: String(row.og_image ?? ""), twitterCard: row.twitter_card === "summary" ? "summary" : "summary_large_image", keywords: String(row.keywords ?? ""), jsonLd: String(row.json_ld ?? ""), updatedAt: String(row.updated_at ?? "") };
}

export async function saveSiteSeoSettings(db: D1DatabaseLike, input: Partial<SiteSeoSettings>) {
  const current = await getSiteSeoSettings(db);
  const next = { ...current, ...input, key: "global" as const, updatedAt: new Date().toISOString() };
  await db.prepare("INSERT INTO site_seo_settings (setting_key,title,description,canonical,og_title,og_description,og_image,twitter_card,keywords,json_ld,updated_at) VALUES ('global',?,?,?,?,?,?,?,?,?,?) ON CONFLICT(setting_key) DO UPDATE SET title=excluded.title,description=excluded.description,canonical=excluded.canonical,og_title=excluded.og_title,og_description=excluded.og_description,og_image=excluded.og_image,twitter_card=excluded.twitter_card,keywords=excluded.keywords,json_ld=excluded.json_ld,updated_at=excluded.updated_at")
    .bind(next.title, next.description, next.canonical, next.ogTitle, next.ogDescription, next.ogImage, next.twitterCard, next.keywords, next.jsonLd, next.updatedAt).run();
  return next;
}
