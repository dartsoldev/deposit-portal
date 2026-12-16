import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { FAQ, SITE } from "@/lib/content";

export const metadata: Metadata = {
  title: "Security deposit questions, answered",
  description: "How long a New York or New Jersey landlord has to return a security deposit, what can be deducted, what double damages mean, and what Aravana Law does for you. No fee unless you recover.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <main className="wrap page">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage",
        mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
      <header className="page-head">
        <p className="eyebrow">Frequently asked questions</p>
        <h1>Security deposit questions, answered.</h1>
        <p className="lead">Plain answers about New York and New Jersey deposit law and how a claim with Aravana Law works. General information, not legal advice; the attorney reviews the facts of your own case.</p>
      </header>
      <div className="faq-list">
        {FAQ.map((f) => (
          <details key={f.q} className="faq-item">
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
      <section className="cta-band">
        <div>
          <h2>Ready to get your deposit back?</h2>
          <p>Five minutes to start. An attorney reviews every claim. Nothing is owed if nothing is recovered.</p>
        </div>
        <a className="btn cta big" href="/">Start my claim</a>
      </section>
      <p className="fine" style={{ marginTop: 22 }}>Last reviewed December 2026. Laws change; the attorney confirms what applies to your lease and move-out date. Links: <a href={`${SITE}/resources`}>Resources</a>.</p>
    </main>
  );
}
