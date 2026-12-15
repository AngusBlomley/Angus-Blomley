import type { ReactNode } from "react";
import { AREAS, BUSINESS_NAME, PHONE_INTERNATIONAL, SITE_URL } from "@/lib/business";

/**
 * The business, described once for every local page in the format search engines read.
 * ProfessionalService is schema.org's kind of LocalBusiness for work like this.
 * The name and phone number must match the Google Business Profile exactly.
 * No street address: the work is done at the client's premises.
 */
const businessData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#business`,
  name: BUSINESS_NAME,
  description:
    "Websites and search engine optimisation for local businesses in Bangor, Co. Down and Belfast, and contract software development.",
  url: SITE_URL,
  telephone: PHONE_INTERNATIONAL,
  image: `${SITE_URL}/images/logo/ab-logo-light.png`,
  logo: `${SITE_URL}/images/logo/ab-logo-light.png`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bangor",
    addressRegion: "County Down",
    addressCountry: "GB",
  },
  areaServed: AREAS.map((name) => ({ "@type": "City", name })),
  knowsAbout: ["Web design", "Search engine optimisation", "Local SEO", "Software development"],
  founder: {
    "@type": "Person",
    name: "Angus Blomley",
    url: `${SITE_URL}/aboutMe`,
    sameAs: [
      "https://www.linkedin.com/in/angus-blomley-82b45a177/",
      "https://github.com/AngusBlomley",
    ],
  },
};

export default function WebsitesLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(businessData) }}
      />
      {children}
    </>
  );
}
