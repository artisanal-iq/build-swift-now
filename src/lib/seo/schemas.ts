/**
 * Schema.org JSON-LD builders for SprintBuilds marketing site.
 * All functions return a plain object ready for JSON.stringify.
 */

const BASE_URL = 'https://sprintbuilds.dev';

export interface JsonLD {
  '@context': 'https://schema.org';
  '@type': string;
  [key: string]: unknown;
}

/** Site-wide Organization (static info in index.html, also injected for SSR resilience) */
export function organizationSchema(): JsonLD {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'SprintBuilds',
    url: BASE_URL,
    logo: `${BASE_URL}/logo.svg`,
    description:
      'Custom apps, tools, and AI-powered builds delivered in 2 weeks for a flat $2,000.',
    email: 'hello@sprintbuilds.dev',
    foundingDate: '2024',
    sameAs: [
      'https://twitter.com/sprintbuilds',
      'https://linkedin.com/company/sprintbuilds',
    ],
  };
}

/** Homepage Product (the core SprintBuild service offering) */
export function productSchema(): JsonLD {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: 'SprintBuild – 2-Week App Build',
    description:
      'Full-stack application development delivered in 14 days for a flat $2,000. Includes MVP, AI tools, internal dashboards, and automation builds.',
    brand: {
      '@type': 'Brand',
      name: 'SprintBuilds',
    },
    offers: [
      {
        '@type': 'Offer',
        name: 'Standard Build',
        price: '2000.00',
        priceCurrency: 'USD',
        description: 'MVP build with responsive UI, LLM-ready architecture, source code handoff, and 14-day bug fix guarantee.',
      },
      {
        '@type': 'Offer',
        name: 'Launch Ready',
        price: '2500.00',
        priceCurrency: 'USD',
        description: 'Everything in Standard plus production deployment, domain & SSL setup, and performance optimization.',
      },
      {
        '@type': 'Offer',
        name: 'Scaling Support',
        price: '2750.00',
        priceCurrency: 'USD',
        description: 'Everything in Launch Ready plus monthly feature updates, priority support, and analytics monitoring.',
      },
    ],
  };
}

/** SoftwareApplication schema for the platform/process page */
export function softwareApplicationSchema(): JsonLD {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'SprintBuilds Development Platform',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    description:
      'Custom software development platform delivering full-stack applications, AI assistants, internal tools, and automation in 2-week sprints.',
    offers: {
      '@type': 'Offer',
      price: '2000.00',
      priceCurrency: 'USD',
    },
  };
}

/** FAQPage schema – pass an array of { question, answer } objects */
export function faqPageSchema(
  faqs: { question: string; answer: string }[]
): JsonLD {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

/** Article schema for blog posts */
export function articleSchema(
  title: string,
  slug: string,
  excerpt?: string
): JsonLD {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    url: `${BASE_URL}/blog/${slug}`,
    description: excerpt || title,
    author: {
      '@type': 'Organization',
      name: 'SprintBuilds',
    },
    publisher: {
      '@type': 'Organization',
      name: 'SprintBuilds',
      logo: {
        '@type': 'ImageObject',
        url: `${BASE_URL}/logo.svg`,
      },
    },
  };
}

/** HowTo schema for the "How It Works" section */
export function howToSchema(): JsonLD {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to Get a Custom App Built in 2 Weeks',
    description:
      'Our proven 4-step process: Pitch It, Scope It, Build It, Launch It.',
    step: [
      {
        '@type': 'HowToStep',
        name: 'Pitch It',
        text: 'Tell us your idea, goals, and must-have features in a quick intake form.',
      },
      {
        '@type': 'HowToStep',
        name: 'Scope It',
        text: 'We create a detailed scope, wireframes, and timeline within 48 hours.',
      },
      {
        '@type': 'HowToStep',
        name: 'Build It',
        text: 'Daily updates as we code your app with a modern tech stack and best practices.',
      },
      {
        '@type': 'HowToStep',
        name: 'Launch It',
        text: 'Deploy, handoff source code, and 14-day bug fix guarantee.',
      },
    ],
  };
}

/** BreadcrumbList schema – pass an array of { name, url } objects */
export function breadcrumbListSchema(
  items: { name: string; url: string }[]
): JsonLD {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
