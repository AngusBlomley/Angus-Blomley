import { ThemeProvider } from "@/contexts/theme";
import type { Metadata } from "next";
import { IBM_Plex_Mono, Inter } from "next/font/google";
import Header from "@/components/common/header";
import Footer from "@/components/common/footer";
import { SITE_URL } from "@/lib/business";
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
  title: "Angus Blomley · AI systems engineer",
  description:
    "AI systems engineer in Northern Ireland, building agent pipelines and the full-stack products around them. Open to full-time roles.",
  keywords:
    "AI systems engineer, full-stack developer, Northern Ireland, TypeScript, React, Next.js, Claude Code, MCP",
  authors: [{ name: "Angus Blomley" }],
  openGraph: {
    title: "Angus Blomley · AI systems engineer",
    description:
      "AI systems that pair agents with specialised models, and the full-stack products around them.",
    url: "https://www.angusblomley.com",
    siteName: "Angus Blomley",
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Angus Blomley · AI systems engineer",
    description:
      "AI systems that pair agents with specialised models, and the full-stack products around them.",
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

/** Who the site is about, in the format search engines read. */
const personData = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: "Angus Blomley",
  jobTitle: "AI Systems Engineer",
  url: SITE_URL,
  image: `${SITE_URL}/images/about/portrait.jpeg`,
  sameAs: [
    "https://www.linkedin.com/in/angus-blomley-82b45a177/",
    "https://github.com/AngusBlomley",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${ibmPlexMono.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        {/* Light by default; apply a saved dark choice before the page paints */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){if(localStorage.getItem("themeChoice")==="dark")document.documentElement.classList.add("dark");})();`,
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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personData) }}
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
