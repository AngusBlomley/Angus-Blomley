import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  FaArrowRight,
  FaBolt,
  FaCalendarCheck,
  FaCamera,
  FaChartLine,
  FaCheck,
  FaChevronDown,
  FaComments,
  FaExternalLinkAlt,
  FaFileSignature,
  FaGlobe,
  FaHeading,
  FaKey,
  FaLaptopCode,
  FaMapMarkerAlt,
  FaMobileAlt,
  FaPen,
  FaPhoneAlt,
  FaRobot,
  FaRocket,
  FaSearch,
  FaSyncAlt,
  FaTabletAlt,
  FaTag,
  FaWrench,
} from "react-icons/fa";
import { ContactSection } from "@/components/home/ContactSection";
import { Reveal } from "@/components/common/Reveal";
import { BrowserWindowHeader } from "@/components/common/BrowserWindowHeader";
import { FieldAppPanel } from "@/components/work/FieldAppPanel";
import { VocaboMiniWebsite } from "@/components/work/VocaboMiniWebsite";
import { getChromeStoreStats } from "@/lib/chromeStoreStats";
import { AREAS, PHONE, PHONE_LINK, SITE_URL } from "@/lib/business";
import { trades } from "@/lib/trades";
import { ExampleDevices } from "@/components/websites/ExampleDevices";
import {
  type Item,
  ItemList,
  IconBadge,
  Section,
  eyebrow,
  primaryButton,
} from "@/components/websites/parts";

// Rebuilt at most once a day, so the Vocabo preview's rating stays current.
export const revalidate = 86400;

/** A plain underlined link, used where a button would be too loud. */
const textLink =
  "inline-flex items-center whitespace-nowrap text-sm font-medium underline underline-offset-4 decoration-black/30 dark:decoration-white/40 hover:decoration-current";

const PAGE_URL = `${SITE_URL}/websites`;

export const metadata: Metadata = {
  title: "Web design and SEO in Bangor, Co. Down · Angus Blomley",
  description:
    "Websites for local businesses, built to be found on Google. Web design and SEO by a developer living in Bangor, Co. Down, Northern Ireland. One fixed price agreed before work starts, and you own the domain.",
  keywords:
    "web design Bangor, SEO Bangor Northern Ireland, web designer Bangor, website design County Down, small business website Belfast, local SEO Northern Ireland",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Web design and SEO in Bangor, Co. Down",
    description:
      "Websites for local businesses, built to be found on Google. One fixed price agreed before work starts.",
    url: PAGE_URL,
    siteName: "Angus Blomley",
    locale: "en_GB",
    type: "website",
  },
};

const promises: Item[] = [
  { icon: FaSearch, title: "Built to be found", text: "Set up properly for Google from day one" },
  { icon: FaTag, title: "One fixed price", text: "Agreed in writing before I start" },
  { icon: FaKey, title: "You own it", text: "The domain is in your name" },
];

/** What "SEO" means here, in plain English. */
const search: Item[] = [
  { icon: FaBolt, title: "Fast pages", text: "Google favours sites that load quickly, and so do customers on a phone." },
  { icon: FaHeading, title: "The right words in the right places", text: "Page titles and descriptions that say what you do and where, the way people search for it." },
  { icon: FaMapMarkerAlt, title: "Your Google listing", text: "Your Google Business Profile completed and linked to the site, so you show on the map." },
  { icon: FaSearch, title: "Details Google can read", text: "Your services, area, hours and reviews marked up in the format search engines use." },
  { icon: FaChartLine, title: "Figures every month", text: "Google Search Console set up, so you can see how many people found you and what they searched." },
  { icon: FaRobot, title: "Ready for AI assistants", text: "ChatGPT and others answer from what they can read online. A clear site gives them something to go on." },
];

const included: Item[] = [
  { icon: FaMobileAlt, title: "Works on every screen", text: "Up to 5 pages that load fast and read well on a computer, a tablet and a phone." },
  { icon: FaPen, title: "The words written for you", text: "From a 30-minute chat. You don't have to write anything." },
  { icon: FaCamera, title: "Your photos", text: "Yours, or ones I take when I call in." },
  { icon: FaPhoneAlt, title: "Easy to contact you", text: "Tap-to-call button, contact form, opening hours and a map." },
  { icon: FaGlobe, title: "Your own domain", text: "Registered in your name, so it's yours to keep." },
  { icon: FaSyncAlt, title: "Two rounds of changes", text: "Before it goes live, so it's right." },
];

const steps: Item[] = [
  { icon: FaComments, title: "15-minute chat", text: "You tell me how you get customers now. I show you what I'd build. No obligation." },
  { icon: FaFileSignature, title: "One-page agreement", text: "What's included and the fixed price. Half is paid before I start." },
  { icon: FaLaptopCode, title: "I build it", text: "A preview link within two weeks. You ask for changes." },
  { icon: FaRocket, title: "It goes live", text: "The second half is paid when you're happy. Then it's live on your domain." },
];

const otherWork: Item[] = [
  { icon: FaWrench, title: "Fix the site you have", text: "Make an existing site faster, secure and readable on phones, without starting again." },
  { icon: FaMapMarkerAlt, title: "Google listing only", text: "If you don't need a website, I can sort out how you appear on Google Maps." },
  { icon: FaCalendarCheck, title: "Bookings and quote forms", text: "Let customers book or ask for a price without ringing." },
  { icon: FaTabletAlt, title: "Replace paperwork", text: "Job sheets, checklists and sign-offs on a phone or tablet. I worked on one used by 40+ field engineers." },
  { icon: FaRobot, title: "Automate the repetitive jobs", text: "Reminders, invoices and answers to common enquiries, handled for you." },
];

const costPoints = [
  "After a 15-minute chat you get a single price in writing. It doesn't go up.",
  "Half before I start, half when you're happy with it.",
  "No VAT to add.",
];

const questions: [string, string][] = [
  [
    "I get my work by word of mouth. Why would I need a website?",
    "Word of mouth reaches people who have already heard of you. A website is for the people who haven't: someone who searches Google for what you do, in your town, ready to ring somebody. It also helps with recommendations, because most people look a business up before they call.",
  ],
  [
    "I already have a Facebook page.",
    "Keep it. It's good for regulars. Google rarely shows a Facebook page when a stranger searches for a trade or a service, and many people can't see one properly without an account.",
  ],
  [
    "Will I be top of Google?",
    "I can't promise a position and nobody honestly can. What I can do is build the site so Google can read exactly what you do and where, and show you the figures each month.",
  ],
  [
    "What about ChatGPT and other AI assistants?",
    "More people now ask an AI assistant to recommend a local business. Those tools answer from what they can read on the web, so a clear website gives them something to go on. As with Google, nobody can guarantee you'll be named.",
  ],
  [
    "Who owns the website?",
    "You do. The domain is registered in your name from the start, and the site is yours once it's paid for. If you ever want to move it elsewhere, I'll give you a copy.",
  ],
  [
    "What does it cost after it's built?",
    "Nothing to me unless you want the care plan. That's a small monthly fee covering hosting, your domain renewal, small changes and a monthly report. You can cancel it with a month's notice.",
  ],
];

/** The service and the questions above, in the formats Google reads. The business itself is described once, in the site layout. */
const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Web design and SEO for local businesses",
    description:
      "Fixed-price websites and search engine optimisation for businesses in Bangor, Co. Down and Belfast.",
    url: PAGE_URL,
    provider: { "@id": `${SITE_URL}/#business` },
    areaServed: AREAS.map((name) => ({ "@type": "City", name })),
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: questions.map(([name, text]) => ({
      "@type": "Question",
      name,
      acceptedAnswer: { "@type": "Answer", text },
    })),
  },
];

export default async function Websites() {
  const stats = await getChromeStoreStats();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <main className="bg-theme-bg-light dark:bg-theme-bg-dark text-theme-text-light dark:text-theme-text-dark">
        {/* Opening: who I am beside what I do, as on the home page */}
        <section className="pt-28 pb-14 sm:pb-20">
          <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
            <div className="flex flex-col-reverse md:flex-row md:items-center gap-10 md:gap-16">
              <div className="flex-1 min-w-0">
                <p className={`${eyebrow} mb-3`}>
                  Web design and SEO · Bangor, Co. Down
                </p>
                <h1 className="font-ibmPlexMono italic text-4xl sm:text-5xl font-medium leading-tight mb-5">
                  Websites built to be found on Google
                </h1>
                <p className="mb-7 max-w-lg text-lg opacity-80">
                  I&apos;m Angus, a software developer living in Bangor. I
                  build fast websites for local businesses and set them up
                  properly for search, so customers find you when they look
                  for what you do.
                </p>
                <a href="#contact" className={primaryButton}>
                    Get a free look at your business online
                  </a>
              </div>
              <div className="flex-none max-md:pl-2">
                <Image
                  src="/images/about/portrait.jpeg"
                  alt="Angus Blomley"
                  width={460}
                  height={460}
                  priority
                  sizes="(max-width: 768px) 176px, 288px"
                  className="rounded-full object-cover w-44 h-44 md:w-64 md:h-64 lg:w-72 lg:h-72 ring-1 ring-black/10 dark:ring-white/15 ring-offset-8 ring-offset-theme-bg-light dark:ring-offset-theme-bg-dark"
                />
              </div>
            </div>

            <ul className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-0 sm:divide-x divide-black/[0.07] dark:divide-white/10 border-y border-black/[0.07] dark:border-white/10 py-6">
              {promises.map(({ icon, title, text }) => (
                <li key={title} className="flex items-center gap-4 sm:px-6 first:sm:pl-0">
                  <IconBadge icon={icon} />
                  <div>
                    <p className="font-semibold">{title}</p>
                    <p className="text-sm opacity-70">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Section
          name="The website"
          title="What you get"
          intro="A full website that works on a computer, a tablet and a phone, with everything a local business needs to be found and contacted."
        >
          <ItemList items={included} columns="sm:grid-cols-2 lg:grid-cols-3" />
          <Reveal className="mt-16">
            <ExampleDevices />
          </Reveal>
        </Section>

        <Section
          name="Search"
          title="How I get you found"
          intro="SEO means search engine optimisation: making it easy for Google to understand what you do and where, so it shows you to the right people. This is what I do on every site."
        >
          <ItemList items={search} columns="sm:grid-cols-2 lg:grid-cols-3" />
        </Section>

        <Section
          id="example"
          name="Proof"
          title="Sites I've built, and what they did"
          intro="One for a Co. Down business, and two with their Google figures. Search figures are from Google Search Console, December 2026."
        >
          <div className="space-y-24">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-14 items-center">
              <Reveal className="md:col-span-3">
                <a
                  href="https://stringbox.co.uk"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="StringBox website (opens in a new tab)"
                  className="block"
                >
                  <div className="w-full rounded-lg overflow-hidden shadow-xl ring-1 ring-black/10 dark:ring-white/10">
                    <BrowserWindowHeader />
                    <Image
                      alt="StringBox website home page"
                      src="/images/work/stringbox-home.jpg"
                      width={1440}
                      height={770}
                      className="w-full h-auto"
                    />
                  </div>
                </a>
              </Reveal>
              <div className="md:col-span-2">
                <p className={`${eyebrow} text-xs mb-2`}>A Co. Down business</p>
                <p className="font-ibmPlexMono font-semibold text-3xl sm:text-4xl">StringBox</p>
                <p className="mt-3 opacity-70">
                  A tennis racquet restringing service in Co. Down that
                  takes racquets by post or drop-off. I built the site: what
                  they do, prices, online booking and order tracking, so
                  customers can book without ringing.
                </p>
                <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                  <a
                    href="https://stringbox.co.uk"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={textLink}
                  >
                    Visit site
                    <FaExternalLinkAlt aria-hidden="true" className="ml-2 text-xs" />
                  </a>
                  <Link href="/work/stringBox" className={textLink}>
                    How it was built
                  </Link>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-14 items-center">
              <Reveal className="md:order-2 md:col-span-3">
                <a
                  href="https://www.oxfordcompass.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Oxford Compass website (opens in a new tab)"
                  className="block"
                >
                  <div className="w-full rounded-lg overflow-hidden shadow-xl ring-1 ring-black/10 dark:ring-white/10">
                    <BrowserWindowHeader />
                    <Image
                      alt="Oxford Compass website home page"
                      src="/images/work/oxfordcompass.png"
                      width={1440}
                      height={810}
                      className="w-full h-auto"
                    />
                  </div>
                </a>
              </Reveal>
              <div className="md:col-span-2">
                <p className="font-ibmPlexMono font-semibold text-4xl sm:text-5xl">4,100</p>
                <p className="mt-1 font-semibold">Google search clicks a month</p>
                <p className="mt-3 opacity-70">
                  Oxford Compass is a what&apos;s-on site I helped build in a
                  two-person team. It launched in May 2026 with no visitors.
                  Seven months later it appears in Google results 166,000
                  times a month.
                </p>
                <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                  <a
                    href="https://www.oxfordcompass.org"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={textLink}
                  >
                    Visit site
                    <FaExternalLinkAlt aria-hidden="true" className="ml-2 text-xs" />
                  </a>
                  <Link href="/work/oxfordCompass" className={textLink}>
                    How it was built
                  </Link>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-14 items-center">
              <Reveal className="md:col-span-3">
                <div className="w-full rounded-lg overflow-hidden shadow-xl ring-1 ring-black/10 dark:ring-white/10">
                  <BrowserWindowHeader />
                  <div className="relative aspect-video overflow-hidden">
                    <VocaboMiniWebsite rating={stats.rating} />
                  </div>
                </div>
              </Reveal>
              <div className="md:col-span-2">
                <p className="font-ibmPlexMono font-semibold text-4xl sm:text-5xl">40 → 880</p>
                <p className="mt-1 font-semibold">Google search clicks a month</p>
                <p className="mt-3 opacity-70">
                  Vocabo, where I was the sole developer, between December 2025 and
                  December 2026.
                </p>
                <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                  <a
                    href="https://vocabo.io"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={textLink}
                  >
                    Visit site
                    <FaExternalLinkAlt aria-hidden="true" className="ml-2 text-xs" />
                  </a>
                  <Link href="/work/vocabo" className={textLink}>
                    How it was built
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <p className="mt-10 text-sm opacity-60 max-w-2xl">
            Oxford Compass and Vocabo are not local trade businesses, so I
            won&apos;t promise you the same numbers. They show that I know how
            to get a site found.
          </p>
        </Section>

        <Section
          id="trades"
          name="Your trade"
          title="Who I build for"
          intro="Every kind of business is searched for differently, so each of these pages sets out what that trade's website needs. If yours isn't listed, the same approach applies: ring me or send a message."
        >
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {trades.map((trade) => (
              <li key={trade.slug}>
                <Link
                  href={`/websites/${trade.slug}`}
                  className="flex items-center justify-between gap-4 rounded-xl p-5 bg-black/[0.03] dark:bg-white/5 hover:bg-black/[0.06] dark:hover:bg-white/10 transition-colors"
                >
                  <span className="font-semibold">{trade.heading}</span>
                  <FaArrowRight aria-hidden="true" className="flex-shrink-0 text-sm opacity-60" />
                </Link>
              </li>
            ))}
          </ul>
        </Section>

        <Section
          id="how-it-works"
          name="The process"
          title="How it works"
          intro="Four steps. You pay half to start and half when you're happy."
        >
          <ol className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-6">
            {steps.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className="relative flex md:block gap-5">
                {/* The line that joins each step to the next */}
                {i < steps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute bg-gray-300 dark:bg-white/20 max-md:left-6 max-md:top-12 max-md:-bottom-8 max-md:w-px md:top-6 md:left-12 md:-right-6 md:h-px"
                  />
                )}
                <span
                  aria-hidden="true"
                  className="relative flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-full border border-gray-300 dark:border-white/30 bg-theme-bg-light dark:bg-theme-bg-dark text-lg"
                >
                  <Icon />
                </span>
                <div className="md:mt-5">
                  <p className={`${eyebrow} text-xs`}>Step {i + 1}</p>
                  <h3 className="mt-1 font-semibold text-lg">{title}</h3>
                  <p className="mt-1 text-sm sm:text-base opacity-70">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section name="The price" title="What it costs">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-black/[0.03] dark:bg-white/5 rounded-xl p-6 sm:p-8">
              <h3 className="text-xl font-semibold font-ibmPlexMono">
                One fixed price, agreed before I start
              </h3>
              <ul className="mt-5 space-y-3">
                {costPoints.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <FaCheck aria-hidden="true" className="mt-1 flex-shrink-0 opacity-60" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl p-6 sm:p-8 border border-black/[0.07] dark:border-white/10">
              <h3 className="text-xl font-semibold font-ibmPlexMono">
                Optional care plan
              </h3>
              <p className="mt-5 opacity-80">
                A small monthly fee for hosting, your domain renewed each
                year, up to 30 minutes of small changes a month, and a short
                monthly email showing how many people found you on Google.
              </p>
              <p className="mt-3 text-sm opacity-60">
                Cancel with a month&apos;s notice. You keep the domain and get
                a copy of the site.
              </p>
            </div>
          </div>
        </Section>

        <Section
          name="Other work"
          title="Not just websites"
          intro="I'm a software developer, so if something else is slowing your business down, ask. I'll tell you whether I can do it and what it would cost before any work starts."
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <ItemList items={otherWork} columns="" />
            <Reveal>
              <figure>
                <FieldAppPanel />
                <figcaption className="mt-3 text-sm opacity-60">
                  The tablet app that replaced paperwork for 40+ field
                  engineers.
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </Section>

        <Section name="Before you ask" title="Common questions">
          <div className="max-w-3xl divide-y divide-black/[0.07] dark:divide-white/10 border-y border-black/[0.07] dark:border-white/10">
            {questions.map(([question, answer]) => (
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
          name="The area"
          title="Where I work"
          intro="I'm based in Bangor and happy to call in. Ring me, or send me your business name below, and I'll take a free look at how you show up on Google."
        >
          <a href={PHONE_LINK} className={`${primaryButton} mb-8`}>
            <FaPhoneAlt aria-hidden="true" className="mr-2 text-xs" />
            {PHONE}
          </a>
          <ul className="flex flex-wrap gap-3">
            {AREAS.map((area) => (
              <li
                key={area}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/[0.03] dark:bg-white/5"
              >
                <FaMapMarkerAlt aria-hidden="true" className="opacity-60" />
                {area}
              </li>
            ))}
          </ul>
        </Section>
      </main>
      <ContactSection />
    </>
  );
}
