import { ThemeProvider } from "@/contexts/theme";
import type { Metadata } from "next";
import { IBM_Plex_Mono, Inter } from "next/font/google";
import Header from "@/components/common/header";
import Footer from "@/components/common/footer";
import { AREAS, BUSINESS_NAME, PHONE_INTERNATIONAL, SITE_URL } from "@/lib/business";
import "./styles/globals.css";

const ibmPlexMono = IBM_Plex_Mono({
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-ibm-plex-mono",
});

const inter = Inter({
  weight: ["400", "500", "600", "700"],
  style: ["normal"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.angusblomley.com"),
  title: "Angus Blomley · Software developer in Bangor, Northern Ireland",
  description:
    "Software developer in Bangor, Northern Ireland. Websites and SEO for local businesses, and AI systems and full-stack products on contract.",
  keywords:
    "software developer Bangor, web design Bangor, SEO Northern Ireland, AI systems engineer, contract developer, TypeScript, React, Next.js, Claude Code, MCP",
  authors: [{ name: "Angus Blomley" }],
  openGraph: {
    title: "Angus Blomley · Software developer in Bangor, Northern Ireland",
    description:
      "Websites and SEO for local businesses, and AI systems and full-stack products on contract.",
    url: "https://www.angusblomley.com",
    siteName: "Angus Blomley",
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Angus Blomley · Software developer in Bangor, Northern Ireland",
    description:
      "Websites and SEO for local businesses, and AI systems and full-stack products on contract.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

/**
 * The business, described once for every page in the format search engines read.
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
    "Websites and search engine optimisation for local businesses in Bangor, North Down and Belfast, and contract software development.",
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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${ibmPlexMono.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        {/* Prevent dark mode flash on page load */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){const saved=localStorage.getItem('darkMode');const isDark=saved!==null?JSON.parse(saved):true;if(isDark)document.documentElement.classList.add('dark');})();`,
          }}
        />

        {/* Preconnect to Google Fonts for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />

        <link
          rel="preload"
          href="/fonts/HiraKakuPro-W3.otf"
          as="font"
          type="font/otf"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/HiraKakuPro-W6.otf"
          as="font"
          type="font/otf"
          crossOrigin="anonymous"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta charSet="utf-8" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessData) }}
        />
      </head>
      <body className={inter.className}>
        <ThemeProvider>
            <Header />
            {children}
            <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
