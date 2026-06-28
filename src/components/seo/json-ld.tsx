import { buildPersonJsonLd, buildWebSiteJsonLd } from "@/lib/seo";

export function JsonLd() {
  const person = buildPersonJsonLd();
  const website = buildWebSiteJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }}
      />
    </>
  );
}
