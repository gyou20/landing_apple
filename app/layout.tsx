import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";
import "./route-pages.css";
import "./admin/admin.css";
import { PerformanceDiagnostics } from "./performance-diagnostics";
import { PublicScriptTags } from "./public-script-tags";
import { getContentPageDb } from "../db/content-pages";
import { getSiteSeoSettings } from "../db/site-settings";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const requestHost = requestHeaders.get("x-forwarded-host")?.split(",")[0]?.trim() || requestHeaders.get("host") || "localhost:3000";
  const forwardedProtocol = requestHeaders.get("x-forwarded-proto")?.split(",")[0]?.trim();
  const protocol = forwardedProtocol === "http" || forwardedProtocol === "https" ? forwardedProtocol : requestHost.startsWith("localhost") ? "http" : "https";
  const metadataBase = new URL(`${protocol}://${requestHost}`);
  const fallbackImage = new URL("/og.png", metadataBase).toString();
  let seo = { title: "리뷰인하우스", description: "리뷰인하우스의 서비스와 인사이트를 소개합니다.", ogTitle: "리뷰인하우스", ogDescription: "리뷰인하우스의 서비스와 인사이트를 소개합니다.", ogImage: fallbackImage };
  try {
    const settings = await getSiteSeoSettings(await getContentPageDb());
    seo = { title: settings.title || seo.title, description: settings.description || seo.description, ogTitle: settings.ogTitle || settings.title || seo.ogTitle, ogDescription: settings.ogDescription || settings.description || seo.ogDescription, ogImage: settings.ogImage ? new URL(settings.ogImage, metadataBase).toString() : seo.ogImage };
  } catch (error) {
    console.warn("[seo:public-settings-fallback]", { error });
  }
  return {
    metadataBase,
    title: { default: seo.title, template: "%s | 리뷰인하우스" },
    description: seo.description,
    icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
    openGraph: { title: seo.ogTitle, description: seo.ogDescription, type: "website", images: [{ url: seo.ogImage, width: 1200, height: 630, alt: "리뷰인하우스 미리보기" }] },
    twitter: { card: "summary_large_image", title: seo.ogTitle, description: seo.ogDescription, images: [seo.ogImage] },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ko"><body className={geist.variable}><PublicScriptTags placement="head" /><PublicScriptTags placement="body-start" /><PerformanceDiagnostics />{children}<PublicScriptTags placement="body-end" /></body></html>;
}
