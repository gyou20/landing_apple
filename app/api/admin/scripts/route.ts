import { NextResponse } from "next/server";
import { getAdminUser } from "../../../chatgpt-auth";
import { getContentPageDb } from "../../../../db/content-pages";
import { listScripts, listScriptVersions, publishScripts, upsertScript } from "../../../../db/script-registry";

export const dynamic = "force-dynamic";

async function auth() { return getAdminUser(); }

export async function GET() {
  const user = await auth();
  if (!user) return NextResponse.json({ error: "admin-auth-required" }, { status: 401 });
  const db = await getContentPageDb();
  return NextResponse.json({ scripts: await listScripts(db), versions: await listScriptVersions(db) });
}

export async function PUT(request: Request) {
  const user = await auth();
  if (!user) return NextResponse.json({ error: "admin-auth-required" }, { status: 401 });
  try {
    const script = await upsertScript(await getContentPageDb(), await request.json() as Record<string, unknown>);
    console.info("[script:draft-created]", { user: user.email, scriptId: script.id, placement: script.placement });
    return NextResponse.json({ script });
  } catch (error) {
    const reason = error instanceof Error ? error.message : "script-save-failed";
    console.warn("[script:unsafe-pattern-warning]", { user: user.email, reason });
    return NextResponse.json({ error: reason }, { status: 400 });
  }
}

export async function POST(request: Request) {
  const user = await auth();
  if (!user) return NextResponse.json({ error: "admin-auth-required" }, { status: 401 });
  const body = await request.json() as { reason?: string; reauth?: string };
  if (!body.reauth || body.reauth.length < 4) return NextResponse.json({ error: "reauth-required" }, { status: 403 });
  try {
    const result = await publishScripts(await getContentPageDb(), user.email, String(body.reason ?? "스크립트 발행"));
    console.info("[script:publish-version-created]", { user: user.email, version: result.version });
    return NextResponse.json(result);
  } catch (error) {
    const reason = error instanceof Error ? error.message : "script-publish-failed";
    return NextResponse.json({ error: reason }, { status: 400 });
  }
}
