"use client";
// Review & sign, the way an e-sign service does it: the agreement as a full page of text to scroll, a bar on top with
// Start (jump to the signature) and Finish, the signature block at the bottom already filled with the client's name
// in a signature script, and a Finish confirmation. The server keeps the PDF as the signed record.

import { useEffect, useRef, useState } from "react";
import { api, clearToken, getToken } from "@/lib/api";

type Me = { lead: { firstName: string; lastName: string; status: string } };
type Doc = {
  firm: string; addr: string; phone: string; state: string; client: string; agreementDate: string; title: string; subtitle: string; pursuant: string;
  intro: string; rows: [string, string][]; rowsNote: string; sections: { head: string; paras: string[] }[]; ack: string; attorney: string;
};
type Ret = { status: "review" | "signed"; pdf: string; signedAt?: number; doc?: Doc };

export default function SignPage() {
  const [me, setMe] = useState<Me | null>(null);
  const [ret, setRet] = useState<Ret | null>(null);
  const [url, setUrl] = useState("");
  const [name, setName] = useState("");            // typed by the client in the Name box (empty on purpose)
  const [sig, setSig] = useState("");              // the accepted signature as a PNG data URL, "" until the client signs
  const [sigOpen, setSigOpen] = useState(false);   // the Signature pop-up
  const [tab, setTab] = useState<"type" | "draw">("type");
  const [typeName, setTypeName] = useState("");    // the name shown in the Type tab (prefilled, editable)
  const [drawn, setDrawn] = useState(false);
  const pad = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const agree = !!sig;
  const [confirm, setConfirm] = useState(false);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [stage, setStage] = useState("");   // what is happening while signing, shown in the confirmation box
  const sigRef = useRef<HTMLDivElement>(null);

  async function load() {
    const m = await api<Me>("/api/deposit/me"); setMe(m);
    setTypeName(`${m.lead.firstName} ${m.lead.lastName}`);
    const r = await api<Ret>("/api/deposit/retainer"); setRet(r);
    const bytes = Uint8Array.from(atob(r.pdf), (ch) => ch.charCodeAt(0));
    setUrl(URL.createObjectURL(new Blob([bytes], { type: "application/pdf" })));
  }
  useEffect(() => {
    if (!getToken()) { window.location.href = "/signin"; return; }
    load().catch((x) => { if (x.status === 401) { clearToken(); window.location.href = "/signin"; } else setErr(x.message); });
  }, []);

  // Type tab: the name drawn in the signature script on a transparent canvas
  async function typedPng(text: string) {
    try { await document.fonts.load("600 64px Caveat"); } catch { /* the fallback font is used */ }
    const c = document.createElement("canvas"); c.width = 900; c.height = 240;
    const ctx = c.getContext("2d")!;
    ctx.fillStyle = "#14213a"; ctx.font = "600 72px Caveat, cursive"; ctx.textBaseline = "middle";
    ctx.fillText(text, 30, 130);
    return c.toDataURL("image/png");
  }
  // Draw tab: mouse and touch on a canvas
  const pos = (e: React.MouseEvent | React.TouchEvent) => {
    const c = pad.current!; const r = c.getBoundingClientRect();
    const p = "touches" in e ? e.touches[0] : (e as React.MouseEvent);
    return { x: (p.clientX - r.left) * (c.width / r.width), y: (p.clientY - r.top) * (c.height / r.height) };
  };
  const start = (e: React.MouseEvent | React.TouchEvent) => {
    const ctx = pad.current!.getContext("2d")!; const { x, y } = pos(e);
    ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.strokeStyle = "#14213a";
    ctx.beginPath(); ctx.moveTo(x, y); drawing.current = true;
  };
  const move = (e: React.MouseEvent | React.TouchEvent) => {
    if (!drawing.current) return;
    if ("touches" in e) e.preventDefault();
    const ctx = pad.current!.getContext("2d")!; const { x, y } = pos(e); ctx.lineTo(x, y); ctx.stroke(); setDrawn(true);
  };
  const end = () => { drawing.current = false; };
  const clearPad = () => { const c = pad.current; if (c) { c.getContext("2d")!.clearRect(0, 0, c.width, c.height); } setDrawn(false); };

  async function accept() {
    setErr("");
    if (tab === "type") {
      if (typeName.trim().length < 2) { setErr("Type your name to sign."); return; }
      setSig(await typedPng(typeName.trim()));
    } else {
      if (!drawn) { setErr("Draw your signature first."); return; }
      setSig(pad.current!.toDataURL("image/png"));
    }
    setSigOpen(false);
  }

  async function finish() {
    setErr(""); setBusy(true); setStage("Placing your signature on the agreement…");
    // the server builds two PDFs and the signature record; show the stages so the wait does not feel stuck
    const t1 = setTimeout(() => setStage("Sealing the document and recording the time, your verified phone and a fingerprint of the file…"), 1800);
    const t2 = setTimeout(() => setStage("Almost there, preparing your signed copy…"), 5000);
    try {
      await api("/api/deposit/retainer/sign", { typedName: name.trim(), signature: sig.split(",")[1], agree: true });
      setStage("Signed. Opening your copy…");
      await load();
      setConfirm(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (x) { setErr((x as Error).message); setConfirm(false); }
    finally { clearTimeout(t1); clearTimeout(t2); setBusy(false); setStage(""); }
  }

  const toSignature = () => sigRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  const ready = agree && name.trim().length > 1;
  const missing = (sig ? 0 : 1) + (name.trim().length > 1 ? 0 : 1);
  const today = new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

  if (err && !ret) return <main className="portal"><div className="err">{err}</div><p><a href="/portal">Back to my claim</a></p></main>;
  if (!me || !ret) return <main className="portal"><p className="fine">Preparing your agreement…</p></main>;

  if (ret.status === "signed") {
    return (
      <main className="portal wide">
        <div className="card signed-card">
          <div className="big-ok">✓</div>
          <h1>You&rsquo;re all signed</h1>
          <p className="sub">Signed on {new Date((ret.signedAt ?? 0) * 1000).toLocaleString("en-US")}. The attorney will now review your claim and prepare the demand letter.</p>
          <div className="actions-row">
            <a className="btn" style={{ textDecoration: "none" }} href={url} download={`Aravana Law retainer - ${me.lead.firstName} ${me.lead.lastName}.pdf`}>Download signed PDF</a>
            <a className="btn ghost" href="/portal">Back to my claim</a>
          </div>
        </div>
      </main>
    );
  }

  const d = ret.doc!;
  return (
    <main className="esign">
      <div className="esign-top">
        <div><b>{d.title.replace("AND CONTINGENT FEE AGREEMENT", "Agreement")} · {d.client}</b><small>Review and sign where indicated</small></div>
        <a className="btn ghost small" href="/portal">Close</a>
      </div>
      <div className="esign-bar">
        <span>{ready ? <>When you are done reviewing the document, please click <b>Finish</b>.</> : <>Please fill in {missing} required field{missing === 1 ? "" : "s"}.</>}</span>
        {ready ? <button className="btn finish" disabled={busy} onClick={() => setConfirm(true)}>Finish</button> : <button className="btn finish" onClick={toSignature}>Start</button>}
      </div>

      <div className="paper">
        <div className="lh"><b>{d.firm}</b><span className="dba">d/b/a &nbsp;A R A V A N A &nbsp; L A W</span><small>{d.addr}</small><small>Telephone {d.phone} &nbsp;|&nbsp; ara@aravanalaw.com &nbsp;|&nbsp; www.aravanalaw.com</small></div>
        <h2 className="doc-title">{d.title}</h2>
        <p className="doc-sub">{d.subtitle}</p>
        <p className="doc-sub">{d.pursuant}</p>
        <p className="doc-p">{d.intro}</p>
        <table className="doc-table"><tbody>{d.rows.map(([k, v]) => <tr key={k}><th>{k}</th><td>{v}</td></tr>)}</tbody></table>
        <p className="doc-note">{d.rowsNote}</p>
        {d.sections.map((s) => (
          <section key={s.head}>
            <h3 className="doc-h">{s.head}</h3>
            {s.paras.map((p, i) => <p key={i} className="doc-p" dangerouslySetInnerHTML={{ __html: p }} />)}
          </section>
        ))}
        <div className="doc-ack" dangerouslySetInnerHTML={{ __html: d.ack }} />

        <h3 className="doc-h center">SIGNATURES</h3>
        <div className="sigblock" ref={sigRef}>
          <b>CLIENT</b>
          <div className="sigrow"><span>Signature:</span>
            {sig ? <button type="button" className="sigdone" onClick={() => setSigOpen(true)} title="Change signature"><img src={sig} alt="Your signature" /></button>
                 : <button type="button" className="sigfield req" onClick={() => { setTab("type"); setSigOpen(true); }}><i>✎</i> Signature</button>}
          </div>
          <div className="sigrow"><span>Name:</span><input className={`sigbox${name.trim().length > 1 ? "" : " req"}`} placeholder="Enter value" value={name} onChange={(e) => setName(e.target.value)} aria-label="Your full name" autoComplete="name" /></div>
          <div className="sigrow"><span>Date:</span><span className={`sigbox static${sig ? "" : " req"}`}>{sig ? today : "Filled when you sign"}</span></div>
          {err && <div className="err" style={{ marginTop: 10 }}>{err}</div>}
        </div>
        <div className="sigblock firm">
          <b>{d.firm} d/b/a ARAVANA LAW</b>
          <div className="sigrow"><span>Signature:</span><span className="line" /></div>
          <div className="sigrow"><span>Name:</span><span className="line">{d.attorney}</span></div>
          <div className="sigrow"><span>Date:</span><span className="line" /></div>
        </div>
      </div>

      <div className="esign-foot">
        <span>{ready ? <>Done reviewing this document? Go ahead and select <b>Finish</b>.</> : "Sign and type your name at the bottom to enable Finish."}</span>
        <button className="btn finish" disabled={!ready || busy} onClick={() => setConfirm(true)}>Finish</button>
      </div>

      {sigOpen && (
        <div className="modal" role="dialog" aria-modal="true" onClick={() => setSigOpen(false)}>
          <div className="modal-card sigmodal" onClick={(e) => e.stopPropagation()}>
            <div className="sigmodal-head"><h2>Signature</h2><button type="button" className="x" onClick={() => setSigOpen(false)} aria-label="Close">×</button></div>
            <div className="tabs"><button type="button" className={tab === "draw" ? "on" : ""} onClick={() => setTab("draw")}>Draw</button><button type="button" className={tab === "type" ? "on" : ""} onClick={() => setTab("type")}>Type</button></div>
            {tab === "type" ? (
              <div className="sigarea">
                <input className="typein" value={typeName} onChange={(e) => setTypeName(e.target.value)} aria-label="Name to sign with" />
                <div className="preview script">{typeName || "\u00a0"}</div>
              </div>
            ) : (
              <div className="sigarea">
                <canvas ref={pad} width={900} height={260} className="padc" onMouseDown={start} onMouseMove={move} onMouseUp={end} onMouseLeave={end} onTouchStart={start} onTouchMove={move} onTouchEnd={end} />
                <button type="button" className="btn ghost small" onClick={clearPad}>Clear</button>
              </div>
            )}
            {err && <div className="err">{err}</div>}
            <p className="fine">By electronically signing this document, I agree that my signature is the equivalent of my handwritten signature and is considered an original on all documents, including legally binding contracts.</p>
            <div className="actions-row" style={{ justifyContent: "space-between" }}>
              <button type="button" className="btn ghost" onClick={() => setSigOpen(false)}>Cancel</button>
              <button type="button" className="btn accept" onClick={accept}>Accept and sign</button>
            </div>
          </div>
        </div>
      )}
      {confirm && (
        <div className="modal" role="dialog" aria-modal="true">
          <div className="modal-card">
            <h2>Sign the agreement?</h2>
            {busy ? (
              <div className="working">
                <span className="spinner" aria-hidden="true" />
                <div><b>Signing your agreement</b><span>{stage}</span><small>This takes a few seconds. Please keep this page open.</small></div>
              </div>
            ) : (
              <>
                <p className="sub">Your signature, with the name <b>{name}</b> and today&rsquo;s date, will be placed on the agreement. You will get a signed copy on your claim page.</p>
                <div className="actions-row">
                  <button className="btn finish" onClick={finish}>Yes, sign</button>
                  <button className="btn ghost" onClick={() => setConfirm(false)}>Go back</button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
