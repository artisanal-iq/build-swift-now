/**
 * SEO metadata components for blog pages.
 *
 * Uses react-helmet-async (already in dependencies) for <head> management.
 */

import { Helmet } from 'react-helmet-async'

export interface SeoProps {
  title: string
  description?: string
  canonicalUrl?: string
  ogImage?: string
  ogType?: 'article' | 'website'
  articlePublishedTime?: string
  articleAuthor?: string
  articleTags?: string[]
}

const SITE_NAME = 'SprintBuilds'
const DEFAULT_DESCRIPTION =
  'From idea to production-ready software in 14 days — flat fee, fixed timeline, no surprises.'
const DEFAULT_OG_IMAGE = '/placeholder.svg'

/**
 * Base SEO component — renders <title>, <meta>, and Open Graph tags.
 */
export function Seo({
  title,
  description,
  canonicalUrl,
  ogImage,
  ogType = 'website',
  articlePublishedTime,
  articleAuthor,
  articleTags,
}: SeoProps) {
  const fullTitle = `${title} | ${SITE_NAME}`
  const desc = description ?? DEFAULT_DESCRIPTION
  const image = ogImage ?? DEFAULT_OG_IMAGE

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />

      {/* Open Graph */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:type" content={ogType} />
      <meta property="og:image" content={image} />
      <meta property="og:site_name" content={SITE_NAME} />
      {canonicalUrl && <meta property="og:url" content={canonicalUrl} />}

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={desc} />
      <meta name="twitter:image" content={image} />

      {/* Canonical URL */}
      {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}

      {/* Article-specific metadata */}
      {ogType === 'article' && articlePublishedTime && (
        <meta property="article:published_time" content={articlePublishedTime} />
      )}
      {ogType === 'article' && articleAuthor && (
        <meta property="article:author" content={articleAuthor} />
      )}
      {ogType === 'article' &&
        articleTags?.map((tag) => (
          <meta key={tag} property="article:tag" content={tag} />
        ))}
    </Helmet>
  )
}
