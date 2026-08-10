/**
 * Emits a schema.org block for search engines. Server-rendered, no client cost.
 *
 * The payload is build-time content from `lib/`, never user input, but `<` is
 * still escaped so a stray "</script>" inside a project text can never close
 * the tag early.
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
