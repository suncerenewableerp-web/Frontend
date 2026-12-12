export type Faq = { q: string; a: string };

export type ContentSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  /** 3 = sub-group of the previous section; consecutive sub-groups render side by side. */
  level?: 2 | 3;
};

/** A keyword-targeted landing page (service, location or brand). */
export type LandingPage = {
  slug: string;
  /** Short label used in links, breadcrumbs and nav. */
  name: string;
  /** <title> — keep under ~60 chars; " | Sunce Renewables" is appended. */
  title: string;
  /** Meta description — keep within ~155 chars. */
  description: string;
  h1: string;
  kicker: string;
  intro: string[];
  keywords: string[];
  /** schema.org Service.serviceType */
  serviceType: string;
  areaServed?: string[];
  /** Phone numbers for the call buttons (defaults to the site phone). */
  phones?: string[];
  /** Closing call-to-action box. */
  cta?: { title: string; text: string };
  /** Social share image (path under /public). */
  image?: string;
  /** Photos shown on the page (paths under /public). Missing files are skipped. */
  gallery?: { src: string; alt: string; poster?: boolean }[];
  /** WhatsApp link for this page (defaults to the site WhatsApp). */
  whatsappHref?: string;
  highlights?: string[];
  sections: ContentSection[];
  faqs: Faq[];
};

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  h1: string;
  datePublished: string;
  readMinutes: number;
  keywords: string[];
  intro: string[];
  sections: ContentSection[];
  faqs?: Faq[];
  /** Slugs of service pages to link to at the end of the article. */
  relatedServices: string[];
  /** Extra links (e.g. a location page) shown with the related services. */
  relatedLinks?: { label: string; href: string }[];
};
