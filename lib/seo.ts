import { TOTAL_BANK, TOTAL_QUESTIONS, PASS_MARK } from "./quiz";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://ikizamini.orlabs.co.rw"
).replace(/\/+$/, "");

export const SITE_NAME = "Ikizamini";
export const SITE_DEFAULT_TITLE =
  "Ikizamini – Rwanda Driving Theory Practice Tests";
export const SITE_TITLE_TEMPLATE = "%s | Ikizamini";
export const SITE_DESCRIPTION =
  "Practise Rwanda driving theory test questions in Kinyarwanda and prepare for your driving licence exam. Kwitegura ikizamini cy'amategeko y'umuhanda mu Rwanda.";

export const SITE_KEYWORDS = [
  "Rwanda driving theory test",
  "Rwanda driving test questions",
  "Driving licence test Rwanda",
  "Amategeko y'umuhanda Rwanda",
  "Ibizamini by'amategeko y'umuhanda",
  "Ikizamini cy'uruhushya rwo gutwara ibinyabiziga",
  "Kwitegura ikizamini cyo gutwara imodoka",
  "Ikizamini",
  "Ikizami cy'umutekano mu muhanda",
  "Rwanda provisional driving license practice",
];

/**
 * Last meaningful content/application update for sitemap `lastmod`.
 * Kept deterministic so prerendered sitemap output does not drift per request.
 */
export const SITE_LAST_MODIFIED = new Date("2026-12-08T00:00:00.000Z");

export function buildHomeJsonLd() {
  const organizationId = `${SITE_URL}/#organization`;
  const websiteId = `${SITE_URL}/#website`;
  const webAppId = `${SITE_URL}/#webapp`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: SITE_NAME,
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/icons/icon-512.png`,
          width: 512,
          height: 512,
        },
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: SITE_NAME,
        alternateName: "Ikizami cy'Umutekano mu Muhanda",
        url: SITE_URL,
        description: SITE_DESCRIPTION,
        inLanguage: ["rw", "en"],
        publisher: {
          "@id": organizationId,
        },
      },
      {
        "@type": "WebApplication",
        "@id": webAppId,
        name: SITE_DEFAULT_TITLE,
        alternateName: "Ikizami cy'Umutekano mu Muhanda",
        url: SITE_URL,
        description: `Online Rwanda driving theory practice platform in Kinyarwanda with ${TOTAL_QUESTIONS} randomized questions per timed 20-minute session drawn from ${TOTAL_BANK} questions (pass mark ${PASS_MARK}/${TOTAL_QUESTIONS}).`,
        applicationCategory: "EducationalApplication",
        operatingSystem: "Any",
        browserRequirements: "Requires JavaScript",
        isAccessibleForFree: true,
        inLanguage: ["rw", "en"],
        image: `${SITE_URL}/opengraph-image`,
        publisher: {
          "@id": organizationId,
        },
        author: {
          "@type": "Person",
          name: "Kamanzi Tony",
          url: "https://kamanzi-tony-portfolio.vercel.app",
        },
      },
    ],
  };
}
