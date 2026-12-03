import { ThemeProvider } from "@/contexts/theme";
import { LanguageProvider } from "@/contexts/language";
import type { Metadata } from "next";
import { IBM_Plex_Mono, Inter } from "next/font/google";
import Header from "@/components/common/header";
import Footer from "@/components/common/footer";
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
  title: "Angus Blomley · AI Systems Engineer",
  description:
    "AI systems engineer building agent pipelines and full-stack products. TypeScript, React, Claude Code, MCP. Available for contract work.",
  keywords:
    "AI systems engineer, agentic development, Claude Code, MCP, AI agents, TypeScript, React, Next.js, Chrome extensions, contract developer",
  authors: [{ name: "Angus Blomley" }],
  openGraph: {
    title: "Angus Blomley · AI Systems Engineer",
    description:
      "AI systems engineer building agent pipelines and full-stack products",
    url: "https://www.angusblomley.com",
    siteName: "Angus Blomley Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Angus Blomley · AI Systems Engineer",
    description:
      "AI systems engineer building agent pipelines and full-stack products",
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

        <link rel="canonical" href="https://www.angusblomley.com" />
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
      </head>
      <body className={inter.className}>
        <ThemeProvider>
          <LanguageProvider>
            <Header />
            {children}
            <Footer />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
