"use client";
// The "enter your code" step, shared by the landing page, the sign-in page and the WordPress hand-off page.
// Shows where the code went, one wide input, a resend link with a 60-second wait, the Verify button and Go back.

import { useEffect, useState } from "react";

export const RESEND_WAIT = 60;

type Props = {
  ending: string;                 // last 4 digits of the phone
  code: string;
  setCode: (v: string) => void;
  busy: boolean;
  err: string;
  onSubmit: (e: React.FormEvent) => void;
  onBack?: () => void;            // omit to hide "Go back"
  onResend?: () => Promise<void>; // omit to hide the resend link
  firm?: { title: string; name: string; addr: string };
};

export default function CodeStep({ ending, code, setCode, busy, err, onSubmit, onBack, onResend, firm }: Props) {
  const [wait, setWait] = useState(RESEND_WAIT);
  const [sent, setSent] = useState("");

  useEffect(() => {
    if (wait <= 0) return;
    const t = setTimeout(() => setWait(wait - 1), 1000);
    return () => clearTimeout(t);
  }, [wait]);

  async function resend() {
    if (!onResend || wait > 0) return;
    setSent("");
    await onResend();
    setSent("A new code is on its way.");
    setWait(RESEND_WAIT);
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <h2>Verify your phone.</h2>
      <p className="sub">We&rsquo;ve sent a verification code to the number ending in <b>{ending}</b>.<br />Please enter the code below:</p>
      <label className="f code"><span className="sr">Verification code</span>
        <input required inputMode="numeric" pattern="[0-9]{6}" maxLength={6} placeholder="Enter verification code"
          value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))} autoFocus />
      </label>
      {onResend && (
        <p className="resend">
          {wait > 0 ? <span>Resend code in {wait}s</span>
            : <button type="button" className="linkbtn" onClick={resend}>Resend code</button>}
          {sent && <em>{sent}</em>}
        </p>
      )}
      {err && <div className="err">{err}</div>}
      <button className="btn cta" disabled={busy || code.length !== 6}>{busy ? "Checking…" : "Verify phone"}</button>
      {onBack && <button type="button" className="linkbtn back" onClick={onBack}>&larr; Go back</button>}
      <p className="fine">The code works for 10 minutes. Check that your phone can receive text messages.</p>
      {firm && (
        <div className="firmblock">
          <small>{firm.title}</small>
          <b>{firm.name}</b>
          <span>{firm.addr}</span>
        </div>
      )}
    </form>
  );
}

export const FIRMS = {
  NY: { title: "New York responsible firm", name: "Naljian Law Firm PLLC d/b/a Aravana Law", addr: "11 Park Place, 3rd Floor, New York, NY 10007" },
  NJ: { title: "New Jersey responsible firm", name: "Naljian Law Firm LLC d/b/a Aravana Law", addr: "174 Route 17 North, Suite 201, Rochelle Park, NJ 07662" },
};
