import { NextResponse } from "next/server";
import { getAdminUser } from "../../../../chatgpt-auth";
import { getContentPageDb } from "../../../../../db/content-pages";
import { listScripts } from "../../../../../db/script-registry";

export const dynamic = "force-dynamic";

export async function GET() {
  const user = await getAdminUser();
  if (!user) return NextResponse.json({ error: "admin-auth-required" }, { status: 401 });
  const scripts = await listScripts(await getContentPageDb());
  const grouped = { head: scripts.filter((script) => script.enabled && script.placement === "head"), "body-start": scripts.filter((script) => script.enabled && script.placement === "body-start"), "body-end": scripts.filter((script) => script.enabled && script.placement === "body-end") };
  console.info("[script:preview-rendered]", { user: user.email, count: scripts.length });
  return NextResponse.json({ scripts, grouped, previewToken: `preview-${crypto.randomUUID()}` });
}
