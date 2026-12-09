import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaArrowRight, FaChevronDown, FaPhoneAlt, FaSearch } from "react-icons/fa";
import { ContactSection } from "@/components/home/ContactSection";
import { Reveal } from "@/components/common/Reveal";
import { ExampleDevices } from "@/components/websites/ExampleDevices";
import {
  ItemList,
  Section,
  eyebrow,
  primaryButton,
  secondaryButton,
} from "@/components/websites/parts";
import { AREAS, PHONE, PHONE_LINK, SITE_URL } from "@/lib/business";
import { getTrade, trades } from "@/lib/trades";

/** One page per entry in src/lib/trades.ts, e.g. /websites/garages. Anything else is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return trades.map((trade) => ({ trade: trade.slug }));
}

type Props = { params: Promise<{ trade: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const trade = getTrade((await params).trade);
  if (!trade) return {};
  const url = `${SITE_URL}/websites/${trade.slug}`;
  return {
    title: { absolute: trade.title },
    description: trade.description,
    alternates: { canonical: url },
    openGraph: {
      title: trade.title.replace(" · Angus Blomley", ""),
      description: trade.description,
      url,
      siteName: "Angus Blomley",
      locale: "en_GB",
      type: "website",
    },
  };
}

/** The figures I can show. The same on every trade page, and all of them checkable. */
const proof: [string, string, string][] = [
  [
    "StringBox",
    "A County Down business",
    "A racquet restringing service. I built the site: what they do, prices, online booking and order tracking.",
  ],
  [
    "4,100",
    "Google clicks a month",
    "Oxford Compass, built in a two-person team. It launched in May 2026 with no visitors and reached this by December 2026.",
  ],
  [
    "40 → 880",
    "Google clicks a month",
    "Vocabo, where I was the sole developer, between December 2025 and December 2026.",
  ],
];

export default async function TradePage({ params }: Props) {
  const trade = getTrade((await params).trade);
  if (!trade) notFound();

  const url = `${SITE_URL}/websites/${trade.slug}`;
  const others = trades.filter((other) => other.slug !== trade.slug);

  /** The page's place in the site and its questions, in the formats Google reads. */
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: trade.heading,
      description: trade.description,
      url,
      provider: { "@id": `${SITE_URL}/#business` },
      areaServed: AREAS.map((name) => ({ "@type": "City", name })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Websites for local businesses", item: `${SITE_URL}/websites` },
        { "@type": "ListItem", position: 3, name: trade.label, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: trade.questions.map(([name, text]) => ({
        "@type": "Question",
        name,
        acceptedAnswer: { "@type": "Answer", text },
      })),
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <main className="bg-theme-bg-light dark:bg-theme-bg-dark text-theme-text-light dark:text-theme-text-dark">
        <section className="pt-28 pb-14 sm:pb-20">
          <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
            <nav aria-label="Breadcrumb" className="mb-6 text-sm opacity-70">
              <Link href="/websites" className="underline underline-offset-4 hover:opacity-100">
                Websites for local businesses
              </Link>
              <span aria-hidden="true" className="mx-2">/</span>
              <span>{trade.label}</span>
            </nav>
            <p className={`${eyebrow} mb-3`}>
              Web design and SEO · Bangor and North Down
            </p>
            <h1 className="font-ibmPlexMono italic text-4xl sm:text-5xl font-semibold leading-tight mb-5 max-w-3xl">
              {trade.heading}
            </h1>
            <p className="mb-7 max-w-2xl text-lg opacity-80">{trade.intro}</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#contact" className={primaryButton}>
                Get a free look at your business online
              </a>
              <a href={PHONE_LINK} className={secondaryButton}>
                <FaPhoneAlt aria-hidden="true" className="mr-2 text-xs" />
                {PHONE}
              </a>
            </div>
          </div>
        </section>

        <Section
          name="The searches"
          title="What your customers type into Google"
          intro="Examples of the kind of search a local customer makes. They are illustrations, not measured figures."
        >
          <ul className="flex flex-wrap gap-3">
            {trade.searches.map((search) => (
              <li
                key={search}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 dark:bg-white/5"
              >
                <FaSearch aria-hidden="true" className="text-xs opacity-60" />
                {search}
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-2xl opacity-80">{trade.searchesNote}</p>
        </Section>

        <Section
          name="The website"
          title={`What a site for ${trade.name} needs`}
          intro={trade.needsIntro}
        >
          <ItemList items={trade.needs} columns="sm:grid-cols-2 lg:grid-cols-3" />
          <Reveal className="mt-16">
            <ExampleDevices site={trade.example} />
          </Reveal>
        </Section>

        <Section name="The pages" title="What I'd build" intro={trade.pagesIntro}>
          <ol className="max-w-3xl divide-y divide-gray-200 dark:divide-white/10 border-y border-gray-200 dark:border-white/10">
            {trade.pages.map(([title, text], i) => (
              <li key={title} className="flex gap-5 py-4">
                <span aria-hidden="true" className="font-ibmPlexMono opacity-50 w-6 flex-shrink-0">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-semibold">{title}</h3>
                  <p className="mt-1 text-sm sm:text-base opacity-70">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section name="Google Maps" title="Your Google listing" intro={trade.listingIntro}>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {trade.listing.map(([title, text]) => (
              <li key={title} className="bg-gray-100 dark:bg-white/5 rounded-xl p-5 sm:p-6">
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-1 text-sm sm:text-base opacity-70">{text}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section
          name="Proof"
          title="Work I can show you"
          intro={`None of these is a site for ${trade.name}, so I won't promise you the same numbers. They show that I know how to get a site found. Search figures are from Google Search Console.`}
        >
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {proof.map(([figure, label, text]) => (
              <li key={figure} className="border border-gray-200 dark:border-white/10 rounded-xl p-5 sm:p-6">
                <p className="font-ibmPlexMono font-semibold text-3xl">{figure}</p>
                <p className="mt-1 font-semibold">{label}</p>
                <p className="mt-3 text-sm sm:text-base opacity-70">{text}</p>
              </li>
            ))}
          </ul>
          <Link href="/websites#example" className={`${secondaryButton} mt-8`}>
            See the sites
            <FaArrowRight aria-hidden="true" className="ml-2 text-xs" />
          </Link>
        </Section>

        <Section name="Before you ask" title={`Questions ${trade.name} ask`}>
          <div className="max-w-3xl divide-y divide-gray-200 dark:divide-white/10 border-y border-gray-200 dark:border-white/10">
            {trade.questions.map(([question, answer]) => (
              <details key={question} className="group">
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none py-5 font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 [&::-webkit-details-marker]:hidden">
                  {question}
                  <FaChevronDown
                    aria-hidden="true"
                    className="flex-shrink-0 opacity-60 transition-transform group-open:rotate-180"
                  />
                </summary>
                <p className="pb-5 pr-8 opacity-80">{answer}</p>
              </details>
            ))}
          </div>
        </Section>

        <Section
          name="The price"
          title="One fixed price, agreed before I start"
          intro="We have a 15-minute chat, then you get a single price in writing. Half is paid before I start and half when you're happy with the site. The domain is registered in your name."
        >
          <div className="flex flex-col sm:flex-row gap-3">
            <Link href="/websites#how-it-works" className={secondaryButton}>
              How it works, step by step
            </Link>
            <a href={PHONE_LINK} className={primaryButton}>
              <FaPhoneAlt aria-hidden="true" className="mr-2 text-xs" />
              {PHONE}
            </a>
          </div>
          <p className="mt-10 text-sm opacity-70">
            I also build websites for{" "}
            {others.map((other, i) => (
              <span key={other.slug}>
                <Link href={`/websites/${other.slug}`} className="underline underline-offset-4 hover:opacity-100">
                  {other.name}
                </Link>
                {i < others.length - 2 ? ", " : i === others.length - 2 ? " and " : ""}
              </span>
            ))}
            , and for{" "}
            <Link href="/websites" className="underline underline-offset-4 hover:opacity-100">
              other local businesses
            </Link>{" "}
            in {AREAS.slice(0, -1).join(", ")} and {AREAS[AREAS.length - 1]}.
          </p>
        </Section>
      </main>
      <ContactSection />
    </>
  );
}
