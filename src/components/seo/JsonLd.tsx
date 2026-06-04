// Renders a schema.org graph as an application/ld+json <script>. Server
// component, so the data ships in the initial HTML for crawlers and AI engines.
type Graph = Record<string, unknown>;

export default function JsonLd({ data }: { data: Graph | Graph[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
