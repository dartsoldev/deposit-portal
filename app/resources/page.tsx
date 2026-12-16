import type { Metadata } from "next";
import { ARTICLES } from "@/lib/content";

export const metadata: Metadata = {
  title: "Resources: security deposit law in New York and New Jersey",
  description: "Short, practical guides to tenant security deposit rights in New York and New Jersey: deadlines, deductions, interest, double damages and what to do when a landlord will not pay.",
  alternates: { canonical: "/resources" },
};

const fmt = (d: string) => new Date(d + "T12:00:00").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

export default function ResourcesPage() {
  return (
    <main className="wrap page">
      <header className="page-head">
        <p className="eyebrow">Resources</p>
        <h1>Know your deposit rights.</h1>
        <p className="lead">Short guides written for tenants, with the statute cited so you can check it yourself.</p>
      </header>
      <div className="article-grid">
        {ARTICLES.map((a) => (
          <a key={a.slug} className="article-card" href={`/resources/${a.slug}`}>
            <span className="tag">{a.state}</span>
            <h2>{a.title}</h2>
            <p>{a.description}</p>
            <small>{fmt(a.date)} · {a.minutes} min read</small>
          </a>
        ))}
      </div>
    </main>
  );
}
