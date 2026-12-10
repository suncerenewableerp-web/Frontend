import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LandingTemplate from "../../../components/seo/LandingTemplate";
import { faqJsonLd, pageMetadata, serviceJsonLd } from "../../../lib/seo";
import { blogLinks, brandLinks, locationLinks, serviceLinks } from "../../../lib/seo-pages/links";
import { SERVICES, getService, serviceUrl } from "../../../lib/seo-pages/services";
import { CORE_SERVICES, getCoreService } from "../../../lib/seo-pages/core-services";

const coreLinks = (exclude: string) => ({
  title: "Our Services",
  links: CORE_SERVICES.filter((c) => c.slug !== exclude).map((c) => ({ label: c.name, href: serviceUrl(c.slug) })),
});

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return [...CORE_SERVICES, ...SERVICES].map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getCoreService(slug) ?? getService(slug);
  if (!page) return {};
  return pageMetadata({
    title: page.title,
    description: page.description,
    path: serviceUrl(page.slug),
    keywords: page.keywords,
    image: page.image,
    imageAlt: page.h1,
  });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const page = getCoreService(slug) ?? getService(slug);
  if (!page) notFound();
  const isCore = Boolean(getCoreService(slug));
  const path = serviceUrl(page.slug);

  return (
    <LandingTemplate
      kicker={page.kicker}
      h1={page.h1}
      intro={page.intro}
      highlights={page.highlights}
      sections={page.sections}
      faqs={page.faqs}
      phones={page.phones}
      cta={page.cta}
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
        { name: page.name, path },
      ]}
      related={
        isCore
          ? [coreLinks(page.slug), ...(page.slug === "solar-inverter" ? [{ ...serviceLinks(undefined, 12), title: "Inverter Services" }, brandLinks(undefined, 8)] : [])]
          : [serviceLinks(page.slug, 12), locationLinks(), brandLinks(undefined, 8), blogLinks(undefined, 4)]
      }
      jsonLd={[
        serviceJsonLd({
          name: page.name,
          description: page.description,
          path,
          serviceType: page.serviceType,
          areaServed: page.areaServed,
          provider: isCore && page.slug !== "solar-inverter" ? "organization" : "localbusiness",
        }),
        faqJsonLd(page.faqs),
      ]}
    />
  );
}
