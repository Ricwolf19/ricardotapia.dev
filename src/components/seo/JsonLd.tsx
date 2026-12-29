/** A `</script>` inside a string would end the block early; the JSON escape for `<` parses back to it. */
const serialize = (node: object): string => JSON.stringify(node).replaceAll("<", "\\u003c");

/**
 * Server-rendered JSON-LD: search engines get structured data in the initial HTML,
 * with no client JS involved. Build the payload with the helpers in `@/lib/schema`.
 * One <script> per node, never an array: readers that parse a block and look for its
 * `@context` find none on an array.
 */
export const JsonLd = ({ data }: { data: object | object[] }) => (
  <>
    {(Array.isArray(data) ? data : [data]).map((node, i) => (
      <script
        key={i}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serialize(node) }}
      />
    ))}
  </>
);
