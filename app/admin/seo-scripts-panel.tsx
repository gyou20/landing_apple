"use client";

import { useEffect, useMemo, useState } from "react";

type Script = { id: string; name: string; note: string; provider: string; code: string; placement: "head" | "body-start" | "body-end"; scope: "site" | "page"; pageId: string; enabled: boolean; status: string; version: string };
type Version = { id: string; version: string; snapshot: string; actorEmail: string; reason: string; createdAt: string };

const emptyScript: Script = { id: "", name: "", note: "", provider: "", code: "", placement: "head", scope: "site", pageId: "", enabled: false, status: "draft", version: "v1.0" };

export function SeoScriptsPanel() {
  const [scripts, setScripts] = useState<Script[]>([]);
  const [versions, setVersions] = useState<Version[]>([]);
  const [selected, setSelected] = useState<Script>(emptyScript);
  const [notice, setNotice] = useState("불러오는 중...");
  const [reauth, setReauth] = useState("");
  const [reason, setReason] = useState("");
  const [beforeCode, setBeforeCode] = useState("");

  async function load() {
    const scriptResponse = await fetch("/api/admin/scripts", { cache: "no-store" });
    const scriptData = await scriptResponse.json();
    setScripts(scriptData.scripts ?? []);
    setVersions(scriptData.versions ?? []);
    setNotice("초안은 저장되지만 공개 반영은 발행 후 적용됩니다.");
  }
  useEffect(() => { void load().catch(() => setNotice("SEO·스크립트 설정을 불러오지 못했습니다.")); }, []);

  async function saveScript() {
    const response = await fetch("/api/admin/scripts", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(selected) });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error ?? "스크립트 저장 실패");
    setSelected(data.script); await load(); setNotice("스크립트 초안을 저장했습니다.");
  }
  async function publish() {
    if (reauth.length < 4) { setNotice("발행 전 추가 확인 암호를 4자 이상 입력하세요."); return; }
    const response = await fetch("/api/admin/scripts", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ reauth, reason }) });
    const data = await response.json();
    if (!response.ok) { setNotice(data.error ?? "스크립트 발행 실패"); return; }
    await load(); setReauth(""); setNotice(`${data.version} 버전으로 발행했습니다.`);
  }
  const diff = useMemo(() => {
    const oldLines = beforeCode.split("\n"); const newLines = selected.code.split("\n");
    return newLines.map((line, index) => ({ line, type: oldLines[index] === line ? "same" : "add" })).concat(oldLines.slice(newLines.length).map((line) => ({ line, type: "remove" })));
  }, [beforeCode, selected.code]);

  return <section className="admin-seo-scripts">
    <div className="admin-panel-heading"><div><span className="admin-eyebrow">SEO · Analytics</span><h2>검색·분석 설정</h2></div><span>{notice}</span></div>
    <div className="admin-list-panel"><h3>스크립트 대시보드</h3><div className="admin-script-list">{scripts.map((script) => <button type="button" key={script.id} onClick={() => { setBeforeCode(script.code); setSelected(script); }}><strong>{script.name || "이름 없는 스크립트"}</strong><small>{script.provider || "custom"} · {script.placement} · {script.status}</small></button>)}</div><button type="button" className="admin-button" onClick={() => { setBeforeCode(""); setSelected({ ...emptyScript, id: `script-${crypto.randomUUID()}` }); }}>+ 스크립트 추가</button></div>
    <div className="admin-seo-grid"><form className="admin-form admin-list-panel" onSubmit={(event) => { event.preventDefault(); void saveScript().catch((error) => setNotice(error.message)); }}><h3>{selected.name || "스크립트 편집"}</h3><label>이름<input value={selected.name} onChange={(event) => setSelected({ ...selected, name: event.target.value })} /></label><label>주석/설명<input value={selected.note} onChange={(event) => setSelected({ ...selected, note: event.target.value })} /></label><label>공급자<input value={selected.provider} onChange={(event) => setSelected({ ...selected, provider: event.target.value })} /></label><label>적용 위치<select value={selected.placement} onChange={(event) => setSelected({ ...selected, placement: event.target.value as Script["placement"] })}><option value="head">head</option><option value="body-start">body 시작</option><option value="body-end">body 끝</option></select></label><label>코드<textarea rows={14} value={selected.code} onChange={(event) => setSelected({ ...selected, code: event.target.value })} /><small className="admin-field-note">eval, new Function, javascript: URL, 인라인 이벤트, document.cookie는 차단됩니다.</small></label><label><input type="checkbox" checked={selected.enabled} onChange={(event) => setSelected({ ...selected, enabled: event.target.checked })} /> 발행 대상 활성화</label><button className="admin-button admin-button-primary">스크립트 초안 저장</button></form>
      <section className="admin-list-panel"><h3>코드 비교 미리보기</h3><p className="admin-field-note">추가 코드는 연두색, 삭제 코드는 빨간색으로 표시합니다. 미리보기는 관리자 전용입니다.</p><pre className="admin-code-diff">{diff.map((item, index) => <code key={`${index}-${item.type}`} className={`diff-${item.type}`}>{item.type === "remove" ? "- " : item.type === "add" ? "+ " : "  "}{item.line}{"\n"}</code>)}</pre><label>변경 사유<input value={reason} onChange={(event) => setReason(event.target.value)} /></label><label>추가 확인 암호<input type="password" value={reauth} onChange={(event) => setReauth(event.target.value)} /></label><button className="admin-button admin-button-primary" type="button" onClick={() => void publish()}>전체 스크립트 발행</button><h4>발행 버전</h4>{versions.map((version) => <div className="admin-version-row" key={version.id}><strong>{version.version}</strong><small>{version.actorEmail} · {new Date(version.createdAt).toLocaleString()}</small></div>)}</section></div>
  </section>;
}
