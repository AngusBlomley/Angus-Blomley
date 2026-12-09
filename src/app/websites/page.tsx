import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { IconType } from "react-icons";
import {
  FaBolt,
  FaCalendarCheck,
  FaCamera,
  FaChartLine,
  FaCheck,
  FaChevronDown,
  FaClock,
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
  FaStar,
  FaSyncAlt,
  FaTabletAlt,
  FaTag,
  FaWrench,
} from "react-icons/fa";
import { ContactSection } from "@/components/home/ContactSection";
import { Reveal } from "@/components/common/Reveal";
import { FieldAppPanel } from "@/components/work/FieldAppPanel";
import { VocaboMiniWebsite } from "@/components/work/VocaboMiniWebsite";
import { getChromeStoreStats } from "@/lib/chromeStoreStats";

// Rebuilt at most once a day, so the Vocabo preview's rating stays current.
export const revalidate = 86400;

const PAGE_URL = "https://www.angusblomley.com/websites";
const PHONE = "07789 308085";
const PHONE_LINK = "tel:+447789308085";
const AREAS = [
  "Bangor",
  "Holywood",
  "Donaghadee",
  "Newtownards",
  "Comber",
  "Belfast",
];

export const metadata: Metadata = {
  title: "Web design and SEO in Bangor, Northern Ireland · Angus Blomley",
  description:
    "Websites for local businesses, built to be found on Google. Web design and SEO by a developer living in Bangor, Northern Ireland. One fixed price agreed before work starts, and you own the domain.",
  keywords:
    "web design Bangor, SEO Bangor Northern Ireland, web designer Bangor, website design North Down, small business website Belfast, local SEO Northern Ireland",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Web design and SEO in Bangor, Northern Ireland",
    description:
      "Websites for local businesses, built to be found on Google. One fixed price agreed before work starts.",
    url: PAGE_URL,
    siteName: "Angus Blomley",
    locale: "en_GB",
    type: "website",
  },
};

interface Item {
  icon: IconType;
  title: string;
  text: string;
}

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

/** Business details and the questions above, in the formats Google reads. No street address: the work is done at the client's premises. */
const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Angus Blomley: web design and SEO for local businesses",
    description:
      "Fixed-price websites and search engine optimisation for businesses in Bangor, North Down and Belfast.",
    url: PAGE_URL,
    telephone: "+447789308085",
    founder: { "@type": "Person", name: "Angus Blomley" },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bangor",
      addressRegion: "County Down",
      addressCountry: "GB",
    },
    areaServed: AREAS.map((name) => ({ "@type": "City", name })),
    knowsAbout: ["Web design", "Search engine optimisation", "Local SEO"],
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

const eyebrow = "font-ibmPlexMono text-sm tracking-wide uppercase opacity-60";
const primaryButton =
  "inline-flex items-center justify-center px-5 py-3 rounded-md text-sm font-medium bg-theme-text-light text-theme-bg-light dark:bg-theme-text-dark dark:text-theme-bg-dark hover:opacity-85 transition-opacity";
const secondaryButton =
  "inline-flex items-center justify-center px-5 py-3 rounded-md text-sm font-medium border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-white/10 transition-colors";

function IconBadge({ icon: Icon }: { icon: IconType }) {
  return (
    <span
      aria-hidden="true"
      className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-lg bg-black/5 dark:bg-white/10 text-lg"
    >
      <Icon />
    </span>
  );
}

function ItemList({ items, columns }: { items: Item[]; columns: string }) {
  return (
    <ul className={`grid grid-cols-1 ${columns} gap-x-8 gap-y-7`}>
      {items.map(({ icon, title, text }) => (
        <li key={title} className="flex items-start gap-4">
          <IconBadge icon={icon} />
          <div>
            <h3 className="font-semibold">{title}</h3>
            <p className="mt-1 text-sm sm:text-base opacity-70">{text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** One band of the page: a small label and heading on the left edge, content below. */
function Section({
  id,
  name,
  title,
  intro,
  children,
}: {
  id?: string;
  name: string;
  title: string;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-20 py-14 sm:py-20 border-t border-gray-200 dark:border-white/10"
    >
      <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
        <Reveal className="max-w-2xl mb-10">
          <p className={`${eyebrow} mb-2`}>{name}</p>
          <h2 className="text-2xl sm:text-3xl font-semibold font-ibmPlexMono">
            {title}
          </h2>
          {intro && <p className="mt-3 text-base sm:text-lg opacity-70">{intro}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  );
}

/** The same example site as it looks in a browser on a computer. Drawn in code. */
function ExampleDesktop() {
  return (
    <div className="rounded-xl overflow-hidden shadow-2xl ring-1 ring-black/10 dark:ring-white/10 bg-white text-gray-900">
      <div aria-hidden="true" className="h-9 px-3 flex items-center gap-1.5 bg-gray-200">
        <span className="w-2.5 h-2.5 rounded-full bg-gray-400" />
        <span className="w-2.5 h-2.5 rounded-full bg-gray-400" />
        <span className="w-2.5 h-2.5 rounded-full bg-gray-400" />
        <span className="ml-3 flex-1 max-w-xs h-5 px-3 rounded-full bg-white text-[10px] leading-5 text-gray-500">
          your-business.co.uk
        </span>
      </div>
      <div className="px-6 py-3 flex items-center justify-between border-b border-gray-200">
        <span className="font-semibold text-sm">Example Plumbing</span>
        <span className="hidden sm:flex items-center gap-5 text-xs text-gray-600">
          <span>Services</span>
          <span>Reviews</span>
          <span>Areas</span>
          <span>Contact</span>
        </span>
        <span className="flex items-center gap-2 rounded-full bg-gray-900 text-white text-xs font-medium px-3 py-1.5">
          <FaPhoneAlt aria-hidden="true" className="text-[10px]" />
          Call now
        </span>
      </div>
      <div className="grid grid-cols-[3fr_2fr] gap-6 px-6 py-7 bg-gray-100">
        <div>
          <p className="text-xl sm:text-2xl font-bold leading-snug">
            Plumbing and heating in Bangor
          </p>
          <p className="mt-2 text-xs sm:text-sm text-gray-600">
            Boilers, bathrooms and repairs. Same-day call-outs across North
            Down.
          </p>
          <div className="mt-3 flex items-center gap-2">
            <span className="flex text-amber-500 text-xs" aria-hidden="true">
              <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
            </span>
            <span className="text-xs text-gray-600">Reviews from Google</span>
          </div>
        </div>
        <span
          aria-hidden="true"
          className="min-h-[7rem] rounded-lg bg-gradient-to-br from-gray-300 to-gray-200 flex items-center justify-center text-gray-500 text-xl"
        >
          <FaCamera />
        </span>
      </div>
      <ul className="grid grid-cols-3 gap-3 px-6 py-5 text-xs">
        {["Boiler service and repair", "Bathroom refits", "Leaks and emergencies"].map((service) => (
          <li key={service} className="rounded-lg border border-gray-200 p-3">
            <FaCheck aria-hidden="true" className="text-gray-500 mb-2" />
            {service}
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * The example site on a current-style phone: thin bezel, pill cut-out, status
 * bar and home bar, turned slightly in 3D. Drawn in code; the business is made up.
 */
function ExamplePhone() {
  return (
    <div className="w-[280px]">
      {/* Turned slightly in 3D; it straightens a little when hovered */}
      <div className="relative [transform:perspective(1400px)_rotateY(-20deg)_rotateX(8deg)_rotateZ(2deg)] motion-safe:transition-transform motion-safe:duration-500 hover:[transform:perspective(1400px)_rotateY(-8deg)_rotateX(3deg)_rotateZ(0deg)]">
        {/* Side buttons */}
        <span aria-hidden="true" className="absolute -left-[3px] top-24 w-[3px] h-7 rounded-l bg-[#a8a39b]" />
        <span aria-hidden="true" className="absolute -left-[3px] top-36 w-[3px] h-12 rounded-l bg-[#a8a39b]" />
        <span aria-hidden="true" className="absolute -left-[3px] top-52 w-[3px] h-12 rounded-l bg-[#a8a39b]" />
        <span aria-hidden="true" className="absolute -right-[3px] top-40 w-[3px] h-20 rounded-r bg-[#a8a39b]" />
        <span aria-hidden="true" className="absolute -right-[2px] top-[22rem] w-[2px] h-12 rounded-r bg-[#8f8a83]" />

        {/* Metal frame, then the black bezel, then the screen */}
        <div className="rounded-[3rem] p-[4px] bg-[linear-gradient(125deg,#e9e6e1_0%,#b9b4ac_18%,#8f8a83_38%,#d8d4cd_55%,#9a958d_75%,#c9c5be_100%)] shadow-[1px_1px_0_#a39e96,2px_2px_0_#99948c,3px_2px_0_#8f8a82,5px_3px_0_#827d76,7px_4px_0_#75716a,9px_5px_0_#68645e,11px_6px_0_#5a5752,40px_54px_70px_rgba(0,0,0,0.5)]">
          <div className="rounded-[2.8rem] p-[5px] bg-black ring-1 ring-inset ring-white/10">
            <div className="relative rounded-[2.55rem] overflow-hidden bg-white text-gray-900 aspect-[9/19.5] flex flex-col">
              {/* Status bar with the pill cut-out */}
              <div className="relative shrink-0 h-11 px-6 flex items-center justify-between text-[11px] font-semibold">
                <span>9:41</span>
                <span aria-hidden="true" className="absolute left-1/2 top-2.5 -translate-x-1/2 w-[76px] h-[22px] rounded-full bg-black" />
                <span aria-hidden="true" className="flex items-center gap-1.5">
                  <span className="flex items-end gap-[2px]">
                    <span className="w-[3px] h-[4px] rounded-sm bg-gray-900" />
                    <span className="w-[3px] h-[6px] rounded-sm bg-gray-900" />
                    <span className="w-[3px] h-[8px] rounded-sm bg-gray-900" />
                    <span className="w-[3px] h-[10px] rounded-sm bg-gray-900" />
                  </span>
                  <span className="relative w-[22px] h-[11px] rounded-[3px] border border-gray-900/60">
                    <span className="absolute inset-[1px] right-[4px] rounded-[1.5px] bg-gray-900" />
                  </span>
                </span>
              </div>

              <div className="px-4 py-3 flex items-center justify-between border-b border-gray-200">
                <span className="font-semibold text-sm">Example Plumbing</span>
                <span className="text-[10px] uppercase tracking-wide text-gray-500">Menu</span>
              </div>
              <div className="px-4 pt-5 pb-4 bg-gray-100">
                <p className="text-lg font-bold leading-snug">
                  Plumbing and heating in Bangor
                </p>
                <p className="mt-1 text-xs text-gray-600">
                  Boilers, bathrooms and repairs. Same-day call-outs.
                </p>
                <div className="mt-3 flex items-center justify-center gap-2 rounded-full bg-gray-900 text-white text-sm font-medium py-2.5">
                  <FaPhoneAlt aria-hidden="true" className="text-xs" />
                  Tap to call
                </div>
              </div>
              <div className="px-4 py-3 flex items-center gap-2 border-b border-gray-200">
                <span className="flex text-amber-500 text-xs" aria-hidden="true">
                  <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
                </span>
                <span className="text-xs text-gray-600">Reviews from Google</span>
              </div>
              <ul className="px-4 py-3 space-y-2 text-xs">
                {["Boiler service and repair", "Bathroom refits", "Leaks and emergencies"].map((service) => (
                  <li key={service} className="flex items-center gap-2">
                    <FaCheck aria-hidden="true" className="text-[10px] text-gray-500" />
                    {service}
                  </li>
                ))}
              </ul>
              <div className="px-4 pt-1 pb-3 border-t border-gray-200">
                <p className="pt-3 text-xs font-semibold">Recent jobs</p>
                <div aria-hidden="true" className="mt-2 grid grid-cols-2 gap-2">
                  <span className="h-12 rounded-lg bg-gradient-to-br from-gray-300 to-gray-200 flex items-center justify-center text-gray-500">
                    <FaCamera />
                  </span>
                  <span className="h-12 rounded-lg bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center text-gray-500">
                    <FaCamera />
                  </span>
                </div>
              </div>
              <div className="px-4 py-1.5 flex items-center gap-2 text-xs text-gray-600">
                <FaClock aria-hidden="true" />
                Open today, 8am to 6pm
              </div>
              <div className="px-4 py-1.5 flex items-center gap-2 text-xs text-gray-600">
                <FaMapMarkerAlt aria-hidden="true" />
                Bangor, Holywood and Donaghadee
              </div>

              {/* Light catching the glass */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(118deg,rgba(255,255,255,0.38)_0%,rgba(255,255,255,0.12)_22%,rgba(255,255,255,0)_38%,rgba(255,255,255,0)_100%)]"
              />

              {/* Home bar */}
              <div className="mt-auto pt-3 pb-2 flex justify-center">
                <span aria-hidden="true" className="w-28 h-1 rounded-full bg-gray-900" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** The example site on a computer with the phone version in front of it. */
function ExampleDevices() {
  return (
    <figure>
      <div className="relative mx-auto max-w-3xl md:pr-28 md:pb-32">
        <ExampleDesktop />
        <div className="max-md:mt-12 max-md:flex max-md:justify-center md:absolute md:right-0 md:bottom-0 md:origin-bottom-right md:scale-[0.78]">
          <ExamplePhone />
        </div>
      </div>
      <figcaption className="mt-8 text-center text-sm opacity-60">
        An example layout on a computer and on a phone. The business is made
        up.
      </figcaption>
    </figure>
  );
}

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
                  Web design and SEO · Bangor, Northern Ireland
                </p>
                <h1 className="font-ibmPlexMono italic text-4xl sm:text-5xl font-semibold leading-tight mb-5">
                  Websites built to be found on Google
                </h1>
                <p className="mb-7 max-w-lg text-lg opacity-80">
                  I&apos;m Angus, a software developer living in Bangor. I
                  build fast websites for local businesses and set them up
                  properly for search, so customers find you when they look
                  for what you do.
                </p>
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

            <ul className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-0 sm:divide-x divide-gray-200 dark:divide-white/10 border-y border-gray-200 dark:border-white/10 py-6">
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
          intro="One for a County Down business, and two with their Google figures. Search figures are from Google Search Console, December 2026."
        >
          <div className="space-y-14">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
              <Reveal>
                <a
                  href="https://stringbox.co.uk"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="StringBox website (opens in a new tab)"
                  className="block"
                >
                  <div className="w-full rounded-lg overflow-hidden shadow-xl ring-1 ring-black/10 dark:ring-white/10">
                    <Image
                      alt="StringBox website home page"
                      src="/images/work/stringbox.jpg"
                      width={1440}
                      height={756}
                      className="w-full h-auto"
                    />
                  </div>
                </a>
              </Reveal>
              <div>
                <p className={`${eyebrow} text-xs mb-2`}>A County Down business</p>
                <p className="font-ibmPlexMono font-semibold text-3xl sm:text-4xl">StringBox</p>
                <p className="mt-3 opacity-70">
                  A tennis racquet restringing service in County Down that
                  takes racquets by post or drop-off. I built the site: what
                  they do, prices, online booking and order tracking, so
                  customers can book without ringing.
                </p>
                <div className="mt-5 flex flex-col sm:flex-row gap-3">
                  <a
                    href="https://stringbox.co.uk"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={primaryButton}
                  >
                    Visit stringbox.co.uk
                    <FaExternalLinkAlt aria-hidden="true" className="ml-2 text-xs" />
                  </a>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
              <Reveal className="md:order-2">
                <a
                  href="https://www.oxfordcompass.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Oxford Compass website (opens in a new tab)"
                  className="block"
                >
                  <div className="w-full rounded-lg overflow-hidden shadow-xl ring-1 ring-black/10 dark:ring-white/10">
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
              <div>
                <p className="font-ibmPlexMono font-semibold text-4xl sm:text-5xl">4,100</p>
                <p className="mt-1 font-semibold">Google search clicks a month</p>
                <p className="mt-3 opacity-70">
                  Oxford Compass is a what&apos;s-on site I helped build in a
                  two-person team. It launched in May 2026 with no visitors.
                  Seven months later it appears in Google results 166,000
                  times a month.
                </p>
                <div className="mt-5 flex flex-col sm:flex-row gap-3">
                  <a
                    href="https://www.oxfordcompass.org"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={secondaryButton}
                  >
                    Visit oxfordcompass.org
                    <FaExternalLinkAlt aria-hidden="true" className="ml-2 text-xs" />
                  </a>
                  <Link href="/work/oxfordCompass" className={secondaryButton}>
                    How it was built
                  </Link>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
              <Reveal>
                <div className="w-full rounded-lg overflow-hidden shadow-xl ring-1 ring-black/10 dark:ring-white/10">
                  <div className="relative aspect-video overflow-hidden">
                    <VocaboMiniWebsite rating={stats.rating} />
                  </div>
                </div>
              </Reveal>
              <div>
                <p className="font-ibmPlexMono font-semibold text-4xl sm:text-5xl">40 → 880</p>
                <p className="mt-1 font-semibold">Google search clicks a month</p>
                <p className="mt-3 opacity-70">
                  <Link href="/work/vocabo" className="underline">
                    Vocabo
                  </Link>
                  , where I was the sole developer, between December 2025 and
                  December 2026.
                </p>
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
            <div className="bg-gray-100 dark:bg-white/5 rounded-xl p-6 sm:p-8">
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
            <div className="rounded-xl p-6 sm:p-8 border border-gray-200 dark:border-white/10">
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
          <div className="max-w-3xl divide-y divide-gray-200 dark:divide-white/10 border-y border-gray-200 dark:border-white/10">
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
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 dark:bg-white/5"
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
