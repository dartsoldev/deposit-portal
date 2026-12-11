"use client";
// The code screen for a client who started on the firm's WordPress site: that form called /api/deposit/start and
// sent the client here with ?lead=<id>&ending=<last 4 digits>. The code was texted to that phone.

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { api, setToken } from "@/lib/api";

function Verify() {
  const q = useSearchParams();
  const leadId = Number(q.get("lead") || 0);
  const ending = q.get("ending") || "";
  const [code, setCode] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  async function verify(e: React.FormEvent) {
    e.preventDefault(); setErr(""); setBusy(true);
    try {
      const r = await api<{ token: string }>("/api/deposit/verify", { leadId, code });
      setToken(r.token); window.location.href = "/portal";
    } catch (x) { setErr((x as Error).message); setBusy(false); }
  }

  if (!leadId) return <main className="portal"><div className="card"><h2>Start your claim</h2><p className="sub">This link is incomplete. Please start from the form, or sign in if you already have a claim.</p><div className="actions-row"><a className="btn" href="/">Start a claim</a><a className="btn ghost" href="/signin">Sign in</a></div></div></main>;

  return (
    <main className="portal">
      <div className="card">
        <form className="form" onSubmit={verify}>
          <h2>Enter your code</h2>
          <p className="sub">Thanks, we have your details. We texted a 6-digit code to the number ending in <b>{ending}</b>. Enter it to open your claim form.</p>
          <label className="f code">Verification code
            <input required inputMode="numeric" pattern="[0-9]{6}" maxLength={6} value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))} autoFocus />
          </label>
          {err && <div className="err">{err}</div>}
          <button className="btn" disabled={busy || code.length !== 6}>{busy ? "Checking…" : "Continue"}</button>
          <p className="fine">The code works for 10 minutes. Didn&rsquo;t get it? <a href="/signin">Request a new code</a> with the same number.</p>
        </form>
      </div>
    </main>
  );
}

export default function VerifyPage() {
  return <Suspense fallback={<main className="portal"><p className="fine">Loading…</p></main>}><Verify /></Suspense>;
}
