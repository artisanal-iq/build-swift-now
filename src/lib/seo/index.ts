export { Seo } from './Seo'
export type { SeoProps } from './Seo'

export {
  organizationSchema,
  productSchema,
  softwareApplicationSchema,
  faqPageSchema,
  articleSchema,
  howToSchema,
  breadcrumbListSchema,
} from './schemas'
export type { JsonLD } from './schemas'

export {
  buildOrganizationSchema,
  buildFAQPageSchema,
  buildHowToSchema,
  buildServiceSchema,
  jsonLdScript,
} from './schema-builders'
export type { SEOProps, SchemaParams } from './schema-builders'
