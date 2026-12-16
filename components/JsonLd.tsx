// Structured data for search engines, rendered as a script tag. `data` is built by our own pages only.
export default function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
