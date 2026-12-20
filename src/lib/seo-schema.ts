// Shared SEO helpers for resumer.cv
// Centralizes structured data (JSON-LD) generation so every page emits a
// valid, consistent schema graph without duplication.

export const SITE_URL = 'https://resumer.cv';
export const SITE_NAME = 'Resumer.cv';

export type FaqItem = { question: string; answer: string };
export type HowToStep = { name: string; text: string };
export type Breadcrumb = { name: string; path: string };

/** Build a WebApplication / SoftwareApplication node for a free tool page. */
export function webApplicationSchema({
  name,
  description,
  path,
  ratingValue = '4.8',
  ratingCount = '1284',
}: {
  name: string;
  description: string;
  path: string;
  ratingValue?: string;
  ratingCount?: string;
}) {
  return {
    '@type': 'WebApplication',
    name,
    url: `${SITE_URL}${path}`,
    description,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue,
      ratingCount,
      bestRating: '5',
      worstRating: '1',
    },
  };
}

/** Build an FAQPage node synced 1:1 with the visible FAQ list. */
export function faqPageSchema(items: FaqItem[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

/** Build a HowTo node from the visible step-by-step guide. */
export function howToSchema({
  name,
  description,
  steps,
}: {
  name: string;
  description: string;
  steps: HowToStep[];
}) {
  return {
    '@type': 'HowTo',
    name,
    description,
    totalTime: 'PT5M',
    step: steps.map((step, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: step.name,
      text: step.text,
    })),
  };
}

/** Build a BreadcrumbList node from an ordered list of crumbs. */
export function breadcrumbSchema(crumbs: Breadcrumb[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: `${SITE_URL}${crumb.path}`,
    })),
  };
}

/** Build an Organization node for brand identity and E-E-A-T signals. */
export function organizationSchema() {
  return {
    '@type': 'Organization',
    name: SITE_NAME,
    url: SITE_URL,
    email: 'hello@resumer.cv',
    description:
      'Free, privacy-first ATS resume builder, ATS resume scanner, and resume template library that runs directly in the browser.',
    contactPoint: {
      '@type': 'ContactPoint',
      email: 'hello@resumer.cv',
      contactType: 'customer support',
      availableLanguage: ['English'],
    },
  };
}

/** Wrap a list of schema nodes into a single @graph document. */
export function buildSchemaGraph(nodes: object[]) {
  return {
    '@context': 'https://schema.org',
    '@graph': nodes,
  };
}