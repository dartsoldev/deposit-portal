"use client";
// The client's own page after the phone code: the claim form on the left, Claim Progress on the right.
//   verified  -> the claim form (submit when complete) + lease upload
//   submitted -> the same form, still editable until the attorney starts the review
//   later statuses -> a summary and the status line; the retainer card when it is ready

import { useEffect, useState } from "react";
import { api, clearToken, getToken } from "@/lib/api";

type Lead = { firstName: string; lastName: string; phone: string; email: string; state: string; status: string };
type FileRow = { id: number; name: string; size: number };
type Claim = {
  yourAddress: string; yourCity: string; yourState: string; yourZip: string;
  landlordName: string; landlordAddress: string; landlordCity: string; landlordState: string; landlordZip: string;
  rentalAddress: string; rentalCity: string; rentalState: string; rentalZip: string;
  leaseStart: string; leaseEnd: string; vacateDate: string;
  monthlyRent: number | null; deposit: number | null; askedLandlord: boolean | null; notes: string;
};
type Me = { lead: Lead; claim: (Claim & { status: string }) | null; files: FileRow[]; signature: { signed_at: number; typed_name: string } | null };

const EMPTY: Claim = {
  yourAddress: "", yourCity: "", yourState: "", yourZip: "",
  landlordName: "", landlordAddress: "", landlordCity: "", landlordState: "", landlordZip: "",
  rentalAddress: "", rentalCity: "", rentalState: "", rentalZip: "",
  leaseStart: "", leaseEnd: "", vacateDate: "", monthlyRent: null, deposit: null, askedLandlord: null, notes: "",
};

const LABEL: Record<string, string> = {
  verified: "Phone confirmed. Tell us about the lease and the deposit.",
  submitted: "Your claim is with the attorney for review.",
  retainer_sent: "Your retainer agreement is ready to sign.",
  signed: "Retainer signed. The attorney is preparing your demand letter.",
  in_review: "The attorney is reviewing your claim.",
  demand_sent: "The demand letter has been sent to your landlord.",
  paid: "The landlord has paid. The firm will contact you about your payment.",
  closed: "This claim is closed.",
};

// Claim Progress, five steps: 1 claim submitted, 2 retainer signed (from the signature itself, not the status order),
// 3 attorney review (done once the demand letter is sent), 4 demand letter sent, 5 landlord's payment.
type Step = "done" | "current" | "todo";
function progress(status: string, signed: boolean): Step[] {
  const submitted = !["new", "verified"].includes(status);
  const sent = status === "demand_sent" || status === "paid" || status === "closed";
  const paid = status === "paid" || status === "closed";
  const steps: Step[] = [
    submitted ? "done" : "current",
    signed ? "done" : submitted ? "current" : "todo",
    sent ? "done" : signed ? "current" : "todo",
    sent ? "done" : "todo",
    paid ? "done" : sent ? "current" : "todo",
  ];
  return steps;
}

const money = (n: number | null) => (n == null ? "" : "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2 }));

export default function Portal() {
  const [me, setMe] = useState<Me | null>(null);
  const [c, setC] = useState<Claim>(EMPTY);
  const [files, setFiles] = useState<FileRow[]>([]);
  const [err, setErr] = useState("");
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState("");

  function load() {
    return api<Me>("/api/deposit/me").then((m) => {
      setMe(m); setFiles(m.files || []);
      if (m.claim) { const { status, ...rest } = m.claim; void status; setC({ ...EMPTY, ...rest }); }
      else setC({ ...EMPTY, yourState: m.lead.state, rentalState: m.lead.state, landlordState: m.lead.state });
    });
  }

  useEffect(() => {
    if (!getToken()) { window.location.href = "/signin"; return; }
    load().catch((x) => { if (x.status === 401) { clearToken(); window.location.href = "/signin"; } else setErr(x.message); });
  }, []);

  const set = (k: keyof Claim) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const t = e.target as HTMLInputElement;
    const v = t.type === "number" ? (t.value === "" ? null : Number(t.value)) : t.value;
    setC({ ...c, [k]: v });
  };

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr(""); setNote(""); setBusy("submit");
    try {
      await api("/api/deposit/claim", { ...c, submit: true });
      await load();
      setNote("Sent. The attorney will review your claim and prepare your agreement.");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (x) { setErr((x as Error).message); } finally { setBusy(""); }
  }

  async function pick(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    e.target.value = "";
    if (!f) return;
    if (f.size > 8 * 1024 * 1024) { setErr("Files must be under 8 MB."); return; }
    setErr(""); setBusy("file");
    try {
      const data = await new Promise<string>((ok, bad) => {
        const r = new FileReader();
        r.onload = () => ok(String(r.result).split(",")[1] || "");
        r.onerror = () => bad(new Error("The file could not be read."));
        r.readAsDataURL(f);
      });
      const r = await api<{ files: FileRow[] }>("/api/deposit/files", { name: f.name, mime: f.type, data });
      setFiles(r.files);
    } catch (x) { setErr((x as Error).message); } finally { setBusy(""); }
  }

  async function drop(id: number) {
    setErr("");
    try { const r = await api<{ files: FileRow[] }>("/api/deposit/files/" + id, undefined, "DELETE"); setFiles(r.files); }
    catch (x) { setErr((x as Error).message); }
  }

  if (err && !me) return <main className="portal"><div className="err">{err}</div></main>;
  if (!me) return <main className="portal"><p className="fine">Loading your claim…</p></main>;
  const { lead } = me;
  const editable = lead.status === "verified" || lead.status === "submitted";
  const submitted = lead.status !== "verified";
  const steps = progress(lead.status, !!me.signature);
  const STEP_NOTE: Record<string, string> = { done: "Done", current: "In progress", todo: "" };
  const STEP_LABEL = ["Fill out info", "Sign retainer", "Attorney review", "Demand letter sent", "Landlord's payment"];

  return (
    <main className="portal wide">
      <div className="phead">
        <div>
          <h1>Welcome, {lead.firstName}</h1>
          <div className={`statusbar ${lead.status}`}><span className="dot" /><span><small>Where your claim stands</small><b>{LABEL[lead.status] || lead.status}</b></span></div>
        </div>
        <button className="btn ghost" onClick={() => { clearToken(); window.location.href = "/signin"; }}>Sign out</button>
      </div>

      <div className="pgrid">
        <div className="pmain">
          {lead.status === "retainer_sent" && <div className="card"><h2>Your agreement is ready</h2><p className="sub">Review the retainer and sign it online. It takes about two minutes.</p><a className="btn" style={{ display: "inline-block", textDecoration: "none" }} href="/portal/sign">Review &amp; sign</a></div>}
          {me.signature && (
            <div className="card signedrow">
              <span className="ok-ic" aria-hidden="true">✓</span>
              <div><b>Retainer agreement signed</b><span>Signed on {new Date(me.signature.signed_at * 1000).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })} as {me.signature.typed_name}</span></div>
              <a className="btn ghost small" href="/portal/sign">View signed copy</a>
            </div>
          )}
          {note && <div className="okbox">{note}</div>}
          {err && <div className="err">{err}</div>}

          {editable ? (
            <form className="card form" onSubmit={submit}>
              <h2>{submitted ? "Your claim" : "Deposit recovery"}</h2>
              <p className="sub">{submitted ? "Already sent. You can still correct something until the attorney starts the review." : "Check your prefilled details and tell us about your rental. All fields are required unless marked optional."}</p>

              <h3>Your details</h3>
              <div className="row2">
                <label className="f">Full name<input value={`${lead.firstName} ${lead.lastName}`} readOnly /></label>
                <label className="f">Phone<input value={lead.phone} readOnly /></label>
              </div>
              <label className="f">Email<input value={lead.email} readOnly /></label>
              <label className="f">Your address<input value={c.yourAddress} onChange={set("yourAddress")} autoComplete="street-address" placeholder="Start typing an address…" /></label>
              <div className="row3">
                <label className="f">City<input value={c.yourCity} onChange={set("yourCity")} /></label>
                <label className="f">State<input value={c.yourState} onChange={set("yourState")} maxLength={2} /></label>
                <label className="f">ZIP code<input value={c.yourZip} onChange={set("yourZip")} inputMode="numeric" /></label>
              </div>

              <h3>Landlord</h3>
              <label className="f">Landlord entity name<input required value={c.landlordName} onChange={set("landlordName")} placeholder="As written on the lease" /></label>
              <label className="f">Landlord address<input required value={c.landlordAddress} onChange={set("landlordAddress")} placeholder="Where rent or notices were sent" /></label>
              <div className="row3">
                <label className="f">City<input required value={c.landlordCity} onChange={set("landlordCity")} /></label>
                <label className="f">State<input value={c.landlordState} onChange={set("landlordState")} maxLength={2} /></label>
                <label className="f">ZIP code<input required value={c.landlordZip} onChange={set("landlordZip")} inputMode="numeric" /></label>
              </div>

              <h3>Rental and deposit</h3>
              <label className="f">Rental property address<input required value={c.rentalAddress} onChange={set("rentalAddress")} placeholder="Include the apartment number" /></label>
              <div className="row3">
                <label className="f">City<input required value={c.rentalCity} onChange={set("rentalCity")} /></label>
                <label className="f">State<input value={c.rentalState} onChange={set("rentalState")} maxLength={2} /></label>
                <label className="f">ZIP code<input required value={c.rentalZip} onChange={set("rentalZip")} inputMode="numeric" /></label>
              </div>
              <div className="row3">
                <label className="f">Lease start date<input required type="date" value={c.leaseStart} onChange={set("leaseStart")} /></label>
                <label className="f">Lease end date<input type="date" value={c.leaseEnd} onChange={set("leaseEnd")} /></label>
                <label className="f">Vacate date<input required type="date" value={c.vacateDate} onChange={set("vacateDate")} /></label>
              </div>
              <div className="row2">
                <label className="f">Monthly rent ($)<input type="number" min={0} step="0.01" value={c.monthlyRent ?? ""} onChange={set("monthlyRent")} /></label>
                <label className="f">Security deposit ($)<input required type="number" min={1} step="0.01" value={c.deposit ?? ""} onChange={set("deposit")} /></label>
              </div>
              <div className="f">Have you already asked the landlord to return the deposit?
                <div className="radios">
                  <label><input type="radio" name="asked" checked={c.askedLandlord === true} onChange={() => setC({ ...c, askedLandlord: true })} /> Yes</label>
                  <label><input type="radio" name="asked" checked={c.askedLandlord === false} onChange={() => setC({ ...c, askedLandlord: false })} /> No</label>
                </div>
              </div>

              <h3>Lease <span className="fine">Optional, but strongly recommended</span></h3>
              {files.length > 0 && (
                <ul className="filelist">
                  {files.map((f) => <li key={f.id}><span>{f.name} <span className="fine">({Math.round(f.size / 1024)} KB)</span></span><button type="button" className="btn ghost small" onClick={() => drop(f.id)}>Remove</button></li>)}
                </ul>
              )}
              {files.length < 5 && (
                <label className="upload">
                  <span className="up-ic" aria-hidden="true">↑</span>
                  <span><b>{busy === "file" ? "Uploading…" : "Upload your lease"}</b><br /><small>PDF, images or documents · max 8 MB each · up to 5 files</small></span>
                  <input type="file" accept="application/pdf,image/jpeg,image/png" onChange={pick} hidden disabled={busy === "file"} />
                </label>
              )}

              <h3>Additional information <span className="fine">Optional</span></h3>
              <label className="f"><span className="sr">Additional information</span>
                <textarea rows={4} value={c.notes} onChange={set("notes")} placeholder="Anything else your attorney should know? For example: I texted the landlord on 9/15 and got no reply." />
              </label>

              <div className="actions submitrow">
                {busy === "submit" && <span className="sending"><span className="spinner small" aria-hidden="true" />Submitting your claim… please wait</span>}
                <button className="btn cta big" disabled={!!busy}>{busy === "submit" ? "Submitting…" : submitted ? "Send correction" : "Submit for attorney review"}</button>
              </div>
            </form>
          ) : (
            <div className="card">
              <h2>Your claim</h2>
              <p className="sub">{c.rentalAddress}, {c.rentalCity} · Deposit {money(c.deposit)} · Landlord {c.landlordName}</p>
              <p>Files: {files.length ? files.map((f) => f.name).join(", ") : "none"}</p>
            </div>
          )}
        </div>

        <aside className="pside">
          <div className="card help">
            <b>Need help?</b>
            <span>Call {"(332) 456-8567"} or email ara@aravanalaw.com. We answer within one business day.</span>
          </div>
          <div className="card progress">
            <b>Claim Progress</b>
            <ol>
              {steps.map((st, i) => (
                <li key={i} className={st}><span className="n">{st === "done" ? "✓" : i + 1}</span><span>{STEP_LABEL[i]}</span><em>{st === "current" && i === 4 ? "Waiting" : STEP_NOTE[st]}</em></li>
              ))}
            </ol>
          </div>
        </aside>
      </div>
      <p className="fine" style={{ marginTop: 16 }}>{lead.firstName} {lead.lastName} · {lead.phone} · {lead.email}</p>
    </main>
  );
}
