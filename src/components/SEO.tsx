import { Helmet } from "react-helmet-async"
import { jsonLdScript } from "@/lib/seo"
import type { SEOProps } from "@/lib/seo"

const DEFAULT_OG_IMAGE = "/placeholder.svg"

export function SEO({ title, description, canonical, ogImage, noIndex, schema }: SEOProps) {
  const fullTitle = title.endsWith("SprintBuild") ? title : `${title} | SprintBuild`
  const ogImg = ogImage ?? DEFAULT_OG_IMAGE
  const canonicalUrl = canonical ?? window.location.href
  const robots = noIndex ? "noindex, nofollow" : "index, follow"

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={robots} />

      {/* Open Graph */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImg} />
      <meta property="og:url" content={canonicalUrl} />

      {/* Twitter Cards */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImg} />

      {/* Canonical */}
      <link rel="canonical" href={canonicalUrl} />

      {/* JSON-LD Schema */}
      {schema && schema.length > 0 && (
        <script type="application/ld+json">{jsonLdScript(schema)}</script>
      )}
    </Helmet>
  )
}

export default SEO
