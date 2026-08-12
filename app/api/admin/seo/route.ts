import { NextResponse } from "next/server";
import { getAdminUser } from "../../../chatgpt-auth";
import { getContentPageDb } from "../../../../db/content-pages";
import { getSiteSeoSettings, saveSiteSeoSettings } from "../../../../db/site-settings";
import { validateSeo } from "../../../../lib/seo-validation";

export const dynamic = "force-dynamic";

export async function GET() {
  const user = await getAdminUser();
  if (!user) return NextResponse.json({ error: "admin-auth-required" }, { status: 401 });
  const settings = await getSiteSeoSettings(await getContentPageDb());
  return NextResponse.json({ settings, validation: validateSeo(settings) });
}

export async function PUT(request: Request) {
  const user = await getAdminUser();
  if (!user) return NextResponse.json({ error: "admin-auth-required" }, { status: 401 });
  try {
    const input = await request.json() as Record<string, unknown>;
    const validation = validateSeo(input);
    if (!validation.valid) return NextResponse.json({ error: "seo-validation-failed", validation }, { status: 400 });
    const settings = await saveSiteSeoSettings(await getContentPageDb(), input);
    console.info("[seo:admin-save-request]", { user: user.email, validation });
    return NextResponse.json({ settings, validation });
  } catch (error) {
    console.error("[seo:admin-save-failed]", { error });
    return NextResponse.json({ error: "seo-save-failed" }, { status: 400 });
  }
}
