/**
 * Server-rendered JSON-LD. Escapes `<` so a stray "</script>" inside any
 * string value cannot break out of the script tag.
 *
 * Usage (server components only -- no "use client" here, the markup must be
 * in the HTML the crawler receives):
 *   <JsonLd data={organizationSchema} />
 */
export function JsonLd({ data }) {
  if (!data) return null;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export default JsonLd;
