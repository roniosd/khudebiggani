import { cleanText, imageUrl, siteUrl } from "@/lib/seo";

/**
 * Schema builders for server-rendered JSON-LD.
 *
 * Rule followed here: only emit a property when there is real data behind it.
 * Google treats invented or non-visible values as spam, so every field below
 * is dropped when the underlying site setting is empty.
 */

const SOCIAL_FIELDS = ["facebook", "twitter", "youtube", "instagram"];

const logoFrom = (setting) =>
  setting?.siteLogo
    ? imageUrl(`uploads/${setting.siteLogo.replace(/^\/+/, "")}`)
    : null;

/** Organization -- the publisher/brand behind the site. Homepage only. */
export const organizationSchema = (setting) => {
  if (!setting?.siteName) return null;

  const logo = logoFrom(setting);
  const sameAs = SOCIAL_FIELDS.map((k) => setting[k])
    .filter((v) => typeof v === "string" && v.startsWith("http"))
    .map((v) => v.trim());

  const description = cleanText(setting.siteDescription || setting.siteTitle);

  const contact = {
    "@type": "ContactPoint",
    contactType: "customer service",
    areaServed: "BD",
    availableLanguage: ["bn", "en"],
    ...(setting.contact1 && { telephone: String(setting.contact1).trim() }),
    ...(setting.email && { email: String(setting.email).trim() }),
  };
  const hasContact = Boolean(setting.contact1 || setting.email);

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: setting.siteName,
    url: `${siteUrl}/`,
    ...(description && { description }),
    ...(logo && { logo: { "@type": "ImageObject", url: logo } }),
    ...(logo && { image: logo }),
    ...(sameAs.length && { sameAs }),
    ...(hasContact && { contactPoint: contact }),
    ...(setting.address && {
      address: {
        "@type": "PostalAddress",
        streetAddress: cleanText(setting.address),
        addressCountry: "BD",
      },
    }),
  };
};

/**
 * WebSite + SearchAction. The target below is the site's real search URL:
 * SearchBar submits to `/{query}`, and an unknown slug resolves to a search
 * page, so this template genuinely works. Do not change it without changing
 * how search navigates.
 */
export const webSiteSchema = (setting) => {
  if (!setting?.siteName) return null;
  const description = cleanText(setting.siteDescription || setting.siteTitle);

  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: `${siteUrl}/`,
    name: setting.siteName,
    ...(description && { description }),
    inLanguage: "bn-BD",
    publisher: { "@id": `${siteUrl}/#organization` },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${siteUrl}/{search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
};
