import { FaExternalLinkAlt } from "react-icons/fa";
import Link from "next/link";
import Image from "next/image";
import {
  earlierWorkLinksData,
  profileLinksData,
} from "@/constants";
import { EducationSection } from "@/components/home/EducationSection";
import { ContactSection } from "@/components/home/ContactSection";
import { BrowserFrame, ExperienceCard } from "@/components/home/ExperienceCard";
import { Reveal } from "@/components/common/Reveal";
import { ScrollTopButton } from "@/components/common/ScrollTopButton";
import { VocaboMiniWebsite } from "@/components/work/VocaboMiniWebsite";
import { FieldAppPanel } from "@/components/work/FieldAppPanel";
import { Timeline } from "@/components/home/Timeline";
import { getChromeStoreStats, type ChromeStoreStats } from "@/lib/chromeStoreStats";

const PAGE_URL = "https://www.angusblomley.com";
const TITLE = "Angus Blomley · AI systems engineer";
const DESCRIPTION =
  "AI systems engineer building agent pipelines and full-stack products. Recent work: Oxford Compass, Vocabo and a field engineering app. Open to full-time roles.";

export const metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PAGE_URL },
};

// Rebuilt at most once a day, so the Vocabo figures stay current.
export const revalidate = 86400;

// The strongest recent work, named in the first screen. Strongest first.
const recentWork = (stats: ChromeStoreStats) => [
  {
    title: "Oxford Compass",
    href: "/work/oxfordCompass",
    text: "Events site, from launch to over 4,000 Google clicks a month in seven months",
  },
  {
    title: "Vocabo",
    href: "/work/vocabo",
    text: `Chrome extension I built as sole developer, with ${stats.users.toLocaleString("en-GB")} weekly users and a ${stats.rating.toFixed(1)}★ rating`,
  },
  {
    title: "Field engineering app",
    href: "#field-app",
    text: "React Native tablet app used on site by 40+ engineers",
  },
];

const howIWork = [
  {
    title: "Agents in parallel",
    text: "Claude Code every day, with several agents working at once across separate checkouts of the same project.",
  },
  {
    title: "The right model for the job",
    text: "Specialised models for narrow tasks such as classification, scoring and language detection, some running on my own hardware, and agents where judgement is needed.",
  },
  {
    title: "Real data first",
    text: "MCP servers for analytics, search and database data, so agents read what is actually happening before they decide.",
  },
  {
    title: "Guardrails in code",
    text: "Hooks that block risky actions, and tests that must fail if a bug comes back.",
  },
];

const linkClass =
  "text-[0.9em] p-1 px-2 rounded-md -ml-2 w-fit hover:bg-black/5 dark:hover:bg-white/20";

export default async function HomePage() {
  const stats = await getChromeStoreStats();

  return (
    <>
      <section
        className="flex items-center w-full pt-32 pb-10"
        aria-label="Introduction"
      >
        <main className="container mx-auto px-4 sm:px-6 max-w-5xl">
          <article className="flex flex-col-reverse md:flex-row md:items-center gap-10 md:gap-16">
            <div className="flex-1 min-w-0">
              <p className="font-ibmPlexMono text-sm tracking-wide uppercase opacity-60 mb-3">
                AI Systems Engineer · Northern Ireland
              </p>
              <h1 className="font-ibmPlexMono italic text-4xl sm:text-5xl lg:text-6xl font-medium mb-5">
                Angus Blomley
              </h1>
              <p className="mb-7 max-w-md text-lg opacity-80">
                I build and manage AI agent pipelines that keep live products
                running.
              </p>
              <Link
                href="#contact"
                className="inline-flex items-center mb-9 px-5 py-2.5 rounded-md text-sm font-medium bg-green-600 text-white hover:bg-green-700 transition-colors"
              >
                Open to full-time roles
              </Link>

              <h2 className="font-ibmPlexMono text-sm opacity-60 mb-3">
                Recent work
              </h2>
              <ul className="mb-8 space-y-3 list-none">
                {recentWork(stats).map((item) => (
                  <li key={item.title}>
                    <Link
                      href={item.href}
                      className="font-medium underline underline-offset-4 hover:opacity-70"
                    >
                      {item.title}
                    </Link>
                    <p className="text-sm opacity-70">{item.text}</p>
                  </li>
                ))}
              </ul>

              <div id="links" className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-2 items-baseline text-sm">
                <h2 className="font-ibmPlexMono opacity-60">Profiles</h2>
                <div className="flex flex-wrap gap-x-5 gap-y-1">
                  {profileLinksData.map((link) => (
                    <a
                      key={link.text}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${linkClass} flex items-center gap-1.5`}
                      aria-label={link.ariaLabel}
                    >
                      <FaExternalLinkAlt className="text-[0.7em] opacity-60" aria-hidden="true" />
                      {link.text}
                    </a>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex-none max-md:pl-2">
              <Image
                src="/images/about/portrait.jpeg"
                alt="Angus Blomley"
                width={460}
                height={460}
                priority
                sizes="(max-width: 768px) 176px, 320px"
                className="rounded-full object-cover w-44 h-44 md:w-64 md:h-64 lg:w-80 lg:h-80 ring-1 ring-black/10 dark:ring-white/15 ring-offset-8 ring-offset-theme-bg-light dark:ring-offset-theme-bg-dark"
              />
            </div>
          </article>
        </main>
      </section>

      <section id="experience" className="scroll-mt-20 py-16 max-md:py-10">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <h2 className="text-2xl font-semibold mb-10 font-ibmPlexMono">
            Experience
          </h2>
          <Timeline>
            <ExperienceCard
              title="Oxford Compass"
              role="AI Systems Engineer · Compute and Cultivate"
              dates="2026"
              href="/work/oxfordCompass"
              media={
                <BrowserFrame>
                  <Image
                    alt="Oxford Compass website"
                    src="/images/work/oxfordcompass.png"
                    width={1440}
                    height={810}
                    className="w-full h-auto"
                  />
                </BrowserFrame>
              }
            >
              Built automated data collection across hundreds of sources for a
              local events aggregator, in a two-person team. The pipeline
              pairs AI agents with specialised models chosen for each job,
              with monitoring that keeps it running and CI with end-to-end
              tests. The site it feeds went from launch in May 2026 to over
              4,000 Google search clicks a month by December.
            </ExperienceCard>

            <ExperienceCard
              title="Vocabo"
              role="Full Stack Developer · Compute and Cultivate"
              dates="May 2024 - Nov 2026"
              href="/work/vocabo"
              media={
                <BrowserFrame>
                  <div className="relative aspect-video overflow-hidden">
                    <VocaboMiniWebsite rating={stats.rating} />
                  </div>
                </BrowserFrame>
              }
            >
              Sole developer on a Chrome extension for vocabulary learning:{" "}
              {stats.users} users, {stats.rating.toFixed(1)}★, 249+ languages.
              Express.js backend on Google App Engine, a pnpm and Turborepo
              monorepo, and PostHog and Search Console connected to the
              codebase through MCP.
            </ExperienceCard>

            <ExperienceCard
              id="field-app"
              title="Field engineering app"
              role="React Native Developer · Compute and Cultivate · Contract"
              dates="Jan 2025 - Jan 2026"
              media={
                <FieldAppPanel />
              }
            >
              A React Native tablet app that 40+ field engineers use on site
              visits. It replaced paperwork with one flow on the device: job
              details, task checklists, risk assessments, timesheets, photos
              and customer sign-off, sent back to the office when the visit
              is done.
            </ExperienceCard>
          </Timeline>

          <h2 className="text-2xl font-semibold mt-16 mb-10 max-md:mt-10 font-ibmPlexMono">
            Side project
          </h2>
          <Timeline>
            <ExperienceCard
              title="Serval"
              role="My own product"
              dates="Jul 2026 - Present"
              href="/work/serval"
              media={
                <BrowserFrame>
                  <Image
                    alt="Serval website"
                    src="/images/work/serval.png"
                    width={1440}
                    height={810}
                    className="w-full h-auto"
                  />
                </BrowserFrame>
              }
            >
              A Chrome and Firefox extension I build in my own time. It counts
              the hours of a language you actually listened to. A very small
              specialised speech model (22 MB) identifies the spoken language
              on the device across 105 languages, with no server and no
              account.
            </ExperienceCard>
          </Timeline>

          <p className="mt-16 max-md:mt-10 text-sm opacity-70 font-ibmPlexMono pl-10 lg:pl-16">
            Earlier work:{" "}
            {earlierWorkLinksData.map((link, i) => (
              <span key={link.text}>
                <Link
                  href={link.href}
                  aria-label={link.ariaLabel}
                  className="underline underline-offset-4 hover:opacity-100"
                >
                  {link.text}
                </Link>
                {i < earlierWorkLinksData.length - 1 ? " · " : ""}
              </span>
            ))}
          </p>
        </div>
      </section>

      <section id="how-i-work" className="scroll-mt-20 py-16 max-md:py-10">
        <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
          <h2 className="text-2xl font-semibold mb-8 font-ibmPlexMono">
            How I work
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 list-none">
            {howIWork.map((item, i) => (
              <li key={item.title}>
                <Reveal
                  delay={(i % 2) * 80}
                  className="h-full bg-black/[0.03] dark:bg-white/5 p-5 sm:p-6 rounded-xl"
                >
                  <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
                  <p className="opacity-70">{item.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <EducationSection />

      <ContactSection />

      <ScrollTopButton />
    </>
  );
}
