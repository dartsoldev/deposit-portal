"use client";
// A returning client: phone -> code -> portal. No password anywhere; the phone is the account.

import { useState } from "react";
import { api, setToken } from "@/lib/api";
import CodeStep from "@/components/CodeStep";

export default function SignIn() {
  const [stage, setStage] = useState<"phone" | "code">("phone");
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [leadId, setLeadId] = useState(0);
  const [ending, setEnding] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  async function send(e: React.FormEvent) {
    e.preventDefault(); setErr(""); setBusy(true);
    try {
      const r = await api<{ leadId: number; phoneEnding: string }>("/api/deposit/login", { phone });
      setLeadId(r.leadId); setEnding(r.phoneEnding); setStage("code");
    } catch (x) { setErr((x as Error).message); } finally { setBusy(false); }
  }
  async function resend() {
    setErr("");
    try { await api("/api/deposit/login", { phone }); } catch (x) { setErr((x as Error).message); }
  }
  async function verify(e: React.FormEvent) {
    e.preventDefault(); setErr(""); setBusy(true);
    try {
      const r = await api<{ token: string }>("/api/deposit/verify", { leadId, code });
      setToken(r.token); window.location.href = "/portal";
    } catch (x) { setErr((x as Error).message); setBusy(false); }
  }

  return (
    <main className="single-page">
      <div className="card">
        {stage === "phone" ? (
          <form className="form" onSubmit={send}>
            <h2>Sign in to your claim</h2>
            <p className="sub">Already started a claim with us? Enter the <b>same mobile number you registered with</b> and we&rsquo;ll text you a one-time code. No password needed.</p>
            <label className="f"><span className="sr">Registered mobile number</span><input required type="tel" inputMode="tel" placeholder="Registered mobile number" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" autoFocus /></label>
            {err && <div className="err">{err}</div>}
            <button className="btn cta" disabled={busy}>{busy ? "Sending…" : "Text me a code"}</button>
            <div className="newhere">
              <span>New here? You don&rsquo;t have a claim yet.</span>
              <a className="btn ghost" href="/">Start a new claim</a>
            </div>
          </form>
        ) : (
          <CodeStep ending={ending} code={code} setCode={setCode} busy={busy} err={err} onSubmit={verify}
            onBack={() => { setStage("phone"); setCode(""); setErr(""); }} onResend={resend} />
        )}
      </div>
    </main>
  );
}
