import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import { ARTICLES, article, FIRM, SITE } from "@/lib/content";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const a = article(slug);
  if (!a) return {};
  return { title: a.title, description: a.description, alternates: { canonical: `/resources/${a.slug}` },
    openGraph: { type: "article", title: a.title, description: a.description, publishedTime: a.date } };
}

const fmt = (d: string) => new Date(d + "T12:00:00").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

export default async function ArticlePage({ params }: Params) {
  const { slug } = await params;
  const a = article(slug);
  if (!a) notFound();
  const others = ARTICLES.filter((x) => x.slug !== a.slug).slice(0, 2);
  return (
    <main className="wrap page article">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: a.title, description: a.description,
        datePublished: a.date, author: { "@type": "Organization", name: FIRM }, publisher: { "@type": "Organization", name: FIRM, url: SITE },
        mainEntityOfPage: `${SITE}/resources/${a.slug}` }} />
      <p className="crumbs"><a href="/resources">Resources</a> <span aria-hidden="true">›</span> {a.state}</p>
      <header className="page-head">
        <h1>{a.title}</h1>
        <p className="lead">{a.description}</p>
        <small className="meta">{fmt(a.date)} · {a.minutes} min read · Aravana Law</small>
      </header>
      <div className="prose">
        {a.body.map((b, i) => (
          <div key={i}>
            {b.h && <h2>{b.h}</h2>}
            {b.p?.map((p, j) => <p key={j}>{p}</p>)}
            {b.ul && <ul>{b.ul.map((li, j) => <li key={j}>{li}</li>)}</ul>}
          </div>
        ))}
      </div>
      <section className="cta-band">
        <div>
          <h2>Think your landlord owes you?</h2>
          <p>Start a claim in five minutes. An attorney reviews it and sends the demand letter. No fee unless you recover.</p>
        </div>
        <a className="btn cta big" href="/">Start my claim</a>
      </section>
      <p className="fine" style={{ marginTop: 18 }}>This article is general information about New York and New Jersey law and is not legal advice. Attorney Advertising.</p>
      {others.length > 0 && (
        <aside className="more">
          <h3>More guides</h3>
          {others.map((o) => <a key={o.slug} href={`/resources/${o.slug}`}>{o.title}</a>)}
        </aside>
      )}
    </main>
  );
}
