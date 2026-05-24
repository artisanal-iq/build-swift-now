/**
 * Schema builder functions used by marketing pages.
 * These complement the base schemas in ./schemas.ts with a different naming style.
 */

/** Props for the general-purpose SEO component (src/components/SEO.tsx) */
export interface SEOProps {
  title: string
  description: string
  canonical?: string
  ogImage?: string
  noIndex?: boolean
  schema?: Record<string, unknown>[]
}

export interface SchemaParams {
  type: string
  data: Record<string, unknown>
}

export function buildOrganizationSchema(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "SprintBuild by Artisanal IQ",
    description: "Get a production-ready app built in 2 weeks for a flat $2,000.",
    url: "https://sprintbuild.io",
    offers: {
      "@type": "Offer",
      price: "2000",
      priceCurrency: "USD",
      description: "Two-week sprint build — one app, flat fee",
    },
  }
}

export function buildFAQPageSchema(faqs: { question: string; answer: string }[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  }
}

export function buildHowToSchema(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to get a custom app built with SprintBuild",
    step: [
      { "@type": "HowToStep", position: 1, name: "Describe your project" },
      { "@type": "HowToStep", position: 2, name: "Lock the scope" },
      { "@type": "HowToStep", position: 3, name: "We build, you review" },
      { "@type": "HowToStep", position: 4, name: "Ship and own" },
    ],
  }
}

export function buildServiceSchema(audienceType: string): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `SprintBuild for ${audienceType}`,
    provider: { "@type": "Organization", name: "Artisanal IQ" },
    areaServed: "Worldwide",
    audience: { "@type": "Audience", audienceType },
  }
}

/**
 * Generates the inner HTML for a <script type="application/ld+json"> block
 * wrapped in a React-friendly dangerouslySetInnerHTML value.
 */
export function jsonLdScript(schemas: Record<string, unknown>[]): string {
  // Wrap array in @graph if multiple schemas
  const payload = schemas.length === 1 ? schemas[0] : { "@context": "https://schema.org", "@graph": schemas }
  return JSON.stringify(payload, null, 2)
}
