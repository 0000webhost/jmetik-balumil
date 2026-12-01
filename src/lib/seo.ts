const SITE = "Jmetik Balamil";

/** Per-route head() metadata, following the source's "<page> | Jmetik Balamil" title pattern. */
export function pageHead(title: string, description: string, options?: { noindex?: boolean }) {
  const fullTitle = `${title} | ${SITE}`;
  return {
    meta: [
      { title: fullTitle },
      { name: "description", content: description },
      { property: "og:title", content: fullTitle },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(options?.noindex ? [{ name: "robots", content: "noindex, nofollow" }] : []),
    ],
  };
}
