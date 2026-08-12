import { listPublishedScripts } from "../db/script-registry";
import { getContentPageDb } from "../db/content-pages";

export async function PublicScriptTags({ placement }: { placement: "head" | "body-start" | "body-end" }) {
  try {
    const scripts = (await listPublishedScripts(await getContentPageDb())).filter((script) => script.placement === placement && script.scope === "site");
    return <>{scripts.map((script) => <script key={script.id} data-script-id={script.id} data-script-provider={script.provider || undefined} dangerouslySetInnerHTML={{ __html: script.code }} />)}</>;
  } catch (error) {
    console.warn("[script:public-load-failed]", { placement, error });
    return null;
  }
}
