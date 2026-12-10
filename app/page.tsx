"use client";
// The landing page: the promise on the left, the start form on the right.
// Step 1 of the client journey: name + phone + email -> a code is texted -> the code opens the claim portal.

import { useState } from "react";
import { api, setToken } from "@/lib/api";

type Stage = "form" | "code";

export default function Landing() {
  const [stage, setStage] = useState<Stage>("form");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [leadId, setLeadId] = useState(0);
  const [ending, setEnding] = useState("");
  const [f, setF] = useState({ firstName: "", lastName: "", phone: "", email: "", zip: "", state: "NY", consent: false });
  const [code, setCode] = useState("");

  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setF({ ...f, [k]: e.target.type === "checkbox" ? (e.target as HTMLInputElement).checked : e.target.value });

  async function start(e: React.FormEvent) {
    e.preventDefault();
    setErr(""); setBusy(true);
    try {
      const r = await api<{ leadId: number; phoneEnding: string }>("/api/deposit/start", f);
      setLeadId(r.leadId); setEnding(r.phoneEnding); setStage("code");
    } catch (x) { setErr((x as Error).message); } finally { setBusy(false); }
  }

  async function verify(e: React.FormEvent) {
    e.preventDefault();
    setErr(""); setBusy(true);
    try {
      const r = await api<{ token: string }>("/api/deposit/verify", { leadId, code });
      setToken(r.token);
      window.location.href = "/portal";
    } catch (x) { setErr((x as Error).message); setBusy(false); }
  }

  return (
    <main className="wrap">
      <section className="hero">
        <div>
          <h1>Your landlord kept your security deposit. New York law says they can&rsquo;t.</h1>
          <p className="lead">
            If your deposit wasn&rsquo;t returned within 14 days of moving out, with an itemized list of any deductions,
            the landlord may have forfeited the right to keep any of it. An attorney at Aravana Law reviews your claim and
            sends the demand letter. No fee unless you recover.
          </p>
          <ul className="points">
            <li>Takes about 5 minutes. Tell us about the lease, the move-out and the deposit.</li>
            <li>A licensed New York or New Jersey attorney reviews every claim before anything is sent.</li>
            <li>Formal demand letter by certified mail, on the firm&rsquo;s letterhead.</li>
            <li>Contingency fee only: nothing is owed if nothing is recovered.</li>
          </ul>
          <p className="trust">Naljian Law Firm PLLC d/b/a Aravana Law · Admitted in New York and New Jersey</p>
        </div>

        <div className="card">
          {stage === "form" ? (
            <form className="form" onSubmit={start}>
              <h2>Start your claim</h2>
              <p className="sub">We&rsquo;ll text you a code to confirm your phone, then open your claim form.</p>
              <div className="row2">
                <label className="f">First name<input required value={f.firstName} onChange={set("firstName")} autoComplete="given-name" /></label>
                <label className="f">Last name<input required value={f.lastName} onChange={set("lastName")} autoComplete="family-name" /></label>
              </div>
              <div className="row2">
                <label className="f">Mobile phone<input required type="tel" inputMode="tel" placeholder="(212) 555-0100" value={f.phone} onChange={set("phone")} autoComplete="tel" /></label>
                <label className="f">ZIP code<input required inputMode="numeric" value={f.zip} onChange={set("zip")} autoComplete="postal-code" /></label>
              </div>
              <label className="f">Email<input required type="email" value={f.email} onChange={set("email")} autoComplete="email" /></label>
              <label className="f">Where was the apartment?
                <select value={f.state} onChange={set("state")}><option value="NY">New York</option><option value="NJ">New Jersey</option></select>
              </label>
              <label className="consent">
                <input type="checkbox" checked={f.consent} onChange={set("consent")} />
                <span>I agree to receive text messages from Aravana Law about my claim, including a one-time verification code. Message and data rates may apply. Reply STOP to unsubscribe.</span>
              </label>
              {err && <div className="err">{err}</div>}
              <button className="btn" disabled={busy}>{busy ? "Sending your code…" : "Text me a code"}</button>
              <p className="fine">Sending this form does not hire an attorney or file anything. The firm confirms it can take your matter before you sign.</p>
              <p className="fine">Already started? <a href="/signin">Sign in with your phone</a>.</p>
            </form>
          ) : (
            <form className="form" onSubmit={verify}>
              <h2>Enter your code</h2>
              <p className="sub">We texted a 6-digit code to the number ending in {ending}.</p>
              <label className="f code">Verification code
                <input required inputMode="numeric" pattern="[0-9]{6}" maxLength={6} value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))} autoFocus />
              </label>
              {err && <div className="err">{err}</div>}
              <button className="btn" disabled={busy || code.length !== 6}>{busy ? "Checking…" : "Continue"}</button>
              <button type="button" className="btn ghost" onClick={() => { setStage("form"); setCode(""); setErr(""); }}>Go back</button>
              <p className="fine">The code works for 10 minutes. Didn&rsquo;t get it? Go back and send the form again.</p>
            </form>
          )}
        </div>
      </section>

      <section className="band" id="how">
        <h2>How it works</h2>
        <div className="steps">
          <div><b>1</b>Tell us about the lease, the move-out date and the deposit. Upload the lease if you have it.</div>
          <div><b>2</b>Review and sign the limited-scope retainer online. It covers the demand and negotiation only.</div>
          <div><b>3</b>An attorney reviews your claim and sends a formal demand letter to the landlord by certified mail.</div>
          <div><b>4</b>The landlord has a set number of days to pay. Recovered money is paid to the firm&rsquo;s trust account, then to you minus the fee.</div>
        </div>
      </section>

      <section className="band faq" id="faq">
        <h2>Questions</h2>
        <details><summary>What does it cost?</summary><p>A contingency fee, a percentage of what is recovered, set out in the retainer you sign. If nothing is recovered, you owe nothing.</p></details>
        <details><summary>What if the landlord still refuses?</summary><p>The retainer covers the demand letter and negotiation. If the landlord does not pay, the attorney explains your options, including small claims court, and you decide what to do next.</p></details>
        <details><summary>Is my information safe?</summary><p>Your details go only to the law firm. They are used to prepare your claim and are not sold or shared with advertisers.</p></details>
        <details><summary>I moved out a while ago. Is it too late?</summary><p>Usually not. The attorney checks the timing as part of the review. The sooner you start, the simpler it is.</p></details>
      </section>
    </main>
  );
}
