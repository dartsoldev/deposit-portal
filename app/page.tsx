"use client";
// The landing page: the promise on the left, the start form on the right.
// Step 1 of the client journey: name + phone + email -> a code is texted -> the code opens the claim portal.

import { useState } from "react";
import { api, setToken } from "@/lib/api";
import CodeStep, { FIRMS } from "@/components/CodeStep";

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

  async function resend() {
    setErr("");
    try { await api("/api/deposit/start", f); } catch (x) { setErr((x as Error).message); }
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

  const firm = FIRMS[f.state === "NJ" ? "NJ" : "NY"];

  return (
    <main>
      <section className="hero-band">
        <div className="wrap hero">
          <div className="hero-copy">
            <h1>Let&rsquo;s get your {f.state === "NJ" ? "New Jersey" : "New York"} security deposit back.</h1>
            <p className="lead">
              Your landlord had a legal deadline to return the deposit with an itemized list of deductions. If they missed it,
              they may have forfeited the right to keep any of it. An attorney at Aravana Law reviews your claim and sends the demand letter.
            </p>
            <p className="trustline"><span className="flag" aria-hidden="true" /> Licensed in <b>New York</b> and <b>New Jersey</b> · No fee unless you recover</p>
            <ul className="points">
              <li>About 5 minutes. Tell us about the lease, the move-out and the deposit.</li>
              <li>A licensed attorney reviews every claim before anything is sent.</li>
              <li>Formal demand letter by certified mail, on the firm&rsquo;s letterhead.</li>
            </ul>
            <Skyline />
          </div>

          <div className="card dark">
            {stage === "form" ? (
              <form className="form" onSubmit={start}>
                <h2>Start your claim.</h2>
                <p className="sub">Tell us who you are. We&rsquo;ll text you a code to confirm your phone, then open your claim form.</p>
                <div className="row2">
                  <label className="f"><span className="sr">First name</span><input required placeholder="First Name" value={f.firstName} onChange={set("firstName")} autoComplete="given-name" /></label>
                  <label className="f"><span className="sr">Last name</span><input required placeholder="Last Name" value={f.lastName} onChange={set("lastName")} autoComplete="family-name" /></label>
                </div>
                <div className="row2">
                  <label className="f"><span className="sr">Mobile phone</span><input required type="tel" inputMode="tel" placeholder="Phone Number" value={f.phone} onChange={set("phone")} autoComplete="tel" /></label>
                  <label className="f"><span className="sr">ZIP code</span><input required inputMode="numeric" placeholder="ZIP Code" value={f.zip} onChange={set("zip")} autoComplete="postal-code" /></label>
                </div>
                <label className="f"><span className="sr">Email</span><input required type="email" placeholder="Email Address" value={f.email} onChange={set("email")} autoComplete="email" /></label>
                <label className="f">Where was the apartment?
                  <select value={f.state} onChange={set("state")}><option value="NY">New York</option><option value="NJ">New Jersey</option></select>
                </label>
                <label className="consent">
                  <input type="checkbox" required checked={f.consent} onChange={set("consent")} />
                  <span>I agree to receive text messages from Aravana Law for purposes related to my claim, including a one-time verification code. Message frequency may vary. Message and data rates may apply. Reply STOP to unsubscribe.</span>
                </label>
                {err && <div className="err">{err}</div>}
                <button className="btn cta" disabled={busy}>{busy ? "Sending your code…" : "Start my claim"}</button>
                <p className="fine">The firm will confirm it can take your matter before you sign anything. Sending this form does not hire an attorney or file a case.</p>
                <div className="firmblock">
                  <small>{firm.title}</small>
                  <b>{firm.name}</b>
                  <span>{firm.addr}</span>
                </div>
                <p className="fine already">Already started? <a href="/signin">Sign in with your phone</a></p>
              </form>
            ) : (
              <CodeStep ending={ending} code={code} setCode={setCode} busy={busy} err={err} onSubmit={verify}
                onBack={() => { setStage("form"); setCode(""); setErr(""); }} onResend={resend} firm={firm} />
            )}
          </div>
        </div>
      </section>

      <div className="wrap">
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
      </div>
    </main>
  );
}

// A simple line-art skyline under the headline. Decorative only.
function Skyline() {
  return (
    <svg className="skyline" viewBox="0 0 520 150" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
      <path d="M0 150h520" />
      <path d="M20 150V92h34v58M27 100h8v8h-8zM39 100h8v8h-8zM27 116h8v8h-8zM39 116h8v8h-8zM27 132h8v8h-8zM39 132h8v8h-8z" />
      <path d="M66 150V60l16-14 16 14v90M74 72h8v8h-8zM90 72h8v8h-8zM74 88h8v8h-8zM90 88h8v8h-8zM74 104h8v8h-8zM90 104h8v8h-8zM74 120h8v8h-8zM90 120h8v8h-8zM74 136h8v8h-8zM90 136h8v8h-8z" />
      <path d="M112 150V110h26v40M118 118h6v6h-6zM128 118h6v6h-6zM118 130h6v6h-6zM128 130h6v6h-6z" />
      <path d="M160 150V30h44v120M160 30l22-18 22 18M171 40h8v9h-8zM185 40h8v9h-8zM171 56h8v9h-8zM185 56h8v9h-8zM171 72h8v9h-8zM185 72h8v9h-8zM171 88h8v9h-8zM185 88h8v9h-8zM171 104h8v9h-8zM185 104h8v9h-8zM171 120h8v9h-8zM185 120h8v9h-8zM171 136h8v9h-8zM185 136h8v9h-8z" />
      <path d="M216 150V84h30v66M222 92h6v7h-6zM232 92h6v7h-6zM222 106h6v7h-6zM232 106h6v7h-6zM222 120h6v7h-6zM232 120h6v7h-6zM222 134h6v7h-6zM232 134h6v7h-6z" />
      <path d="M258 150V52h36v98M276 52V36M270 42h12M266 62h7v8h-7zM279 62h7v8h-7zM266 78h7v8h-7zM279 78h7v8h-7zM266 94h7v8h-7zM279 94h7v8h-7zM266 110h7v8h-7zM279 110h7v8h-7zM266 126h7v8h-7zM279 126h7v8h-7z" />
      <path d="M306 150V100h28v50M312 108h6v7h-6zM322 108h6v7h-6zM312 122h6v7h-6zM322 122h6v7h-6zM312 136h6v7h-6zM322 136h6v7h-6z" />
      <path d="M346 150V70h40v80M352 80h9v9h-9zM367 80h9v9h-9zM352 96h9v9h-9zM367 96h9v9h-9zM352 112h9v9h-9zM367 112h9v9h-9zM352 128h9v9h-9zM367 128h9v9h-9z" />
      <path d="M398 150V116h24v34M404 124h5v6h-5zM413 124h5v6h-5zM404 136h5v6h-5zM413 136h5v6h-5z" />
      <path d="M434 150V88h32v62M440 96h7v8h-7zM452 96h7v8h-7zM440 112h7v8h-7zM452 112h7v8h-7zM440 128h7v8h-7zM452 128h7v8h-7z" />
      <path d="M478 150V120h22v30M484 128h5v6h-5zM493 128h5v6h-5zM484 140h5v6h-5zM493 140h5v6h-5z" />
    </svg>
  );
}
