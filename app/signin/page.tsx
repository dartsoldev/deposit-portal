"use client";
// A returning client: phone -> code -> portal. No password anywhere; the phone is the account.

import { useState } from "react";
import { api, setToken } from "@/lib/api";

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
  async function verify(e: React.FormEvent) {
    e.preventDefault(); setErr(""); setBusy(true);
    try {
      const r = await api<{ token: string }>("/api/deposit/verify", { leadId, code });
      setToken(r.token); window.location.href = "/portal";
    } catch (x) { setErr((x as Error).message); setBusy(false); }
  }

  return (
    <main className="portal">
      <div className="card">
        {stage === "phone" ? (
          <form className="form" onSubmit={send}>
            <h2>Sign in to your claim</h2>
            <p className="sub">Already started a claim with us? Enter the <b>same mobile number you registered with</b> and we&rsquo;ll text you a one-time code. No password needed.</p>
            <label className="f">Registered mobile number<input required type="tel" inputMode="tel" placeholder="(212) 555-0100" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" autoFocus /></label>
            {err && <div className="err">{err}</div>}
            <button className="btn" disabled={busy}>{busy ? "Sending…" : "Text me a code"}</button>
            <div className="newhere">
              <span>New here? You don&rsquo;t have a claim yet.</span>
              <a className="btn ghost" href="/">Start a new claim</a>
            </div>
          </form>
        ) : (
          <form className="form" onSubmit={verify}>
            <h2>Enter your code</h2>
            <p className="sub">If the number ending in {ending} has a claim with us, a 6-digit code was just sent to it.</p>
            <label className="f code">Verification code
              <input required inputMode="numeric" pattern="[0-9]{6}" maxLength={6} value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))} autoFocus />
            </label>
            {err && <div className="err">{err}</div>}
            <button className="btn" disabled={busy || code.length !== 6}>{busy ? "Checking…" : "Continue"}</button>
            <button type="button" className="btn ghost" onClick={() => { setStage("phone"); setCode(""); setErr(""); }}>Go back</button>
          </form>
        )}
      </div>
    </main>
  );
}
