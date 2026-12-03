import { FaExternalLinkAlt } from "react-icons/fa";
import Link from "next/link";
import Image from "next/image";
import {
  workLinksData,
  earlierWorkLinksData,
  profileLinksData,
} from "../constants";
import { EducationSection } from "@/components/home/EducationSection";
import { ContactSection } from "@/components/home/ContactSection";
import { BrowserFrame, ExperienceCard } from "@/components/home/ExperienceCard";
import { Reveal } from "@/components/common/Reveal";
import { ScrollTopButton } from "@/components/common/ScrollTopButton";
import { VocaboMiniWebsite } from "@/components/work/VocaboMiniWebsite";
import { FieldAppPanel } from "@/components/work/FieldAppPanel";
import { Timeline } from "@/components/home/Timeline";
import { getChromeStoreStats } from "@/lib/chromeStoreStats";

// Rebuilt at most once a day, so the Vocabo figures stay current.
export const revalidate = 86400;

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
        className="section flex lg:mt-12 justify-center lg:items-center w-full lg:min-h-[80vh]"
        aria-label="Introduction"
      >
        <main className="max-lg:mt-20 max-lg:w-screen max-sm:w-full max-lg:px-4">
          <article className="grid grid-cols-2 max-md:grid-cols-1 gap-x-8">
            <div className="max-md:mx-auto max-md:w-96 max-sm:w-72">
              <h1 className="font-ibmPlexMono italic mb-2 text-xl md:text-2xl">
                Angus Blomley
              </h1>
              <h2 className="w-full mb-4 text-lg opacity-80">
                AI Systems Engineer
              </h2>
              <p className="mb-5 max-w-sm text-[0.95em] opacity-80">
                I build AI systems that pair agents with specialised models,
                and the full-stack products around them.
              </p>
              <Link
                href="/#contact"
                className="inline-flex items-center mb-8 px-5 py-2.5 rounded-md text-sm font-medium bg-theme-text-light text-theme-bg-light dark:bg-theme-text-dark dark:text-theme-bg-dark hover:opacity-85 transition-opacity"
              >
                Available for contract work
              </Link>

              <div id="links" className="grid grid-cols-1 mb-12">
                <h3 className="font-ibmPlexMono mb-2">Work:</h3>
                {workLinksData.map((link) => (
                  <Link
                    key={link.text}
                    href={link.href}
                    className={linkClass}
                    aria-label={link.ariaLabel}
                  >
                    - {link.text}
                  </Link>
                ))}

                <h3 className="font-ibmPlexMono mt-3 mb-1">Profiles:</h3>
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
            <div className="mx-auto max-lg:mt-5 max-lg:mb-5 max-md:row-start-2">
              <Image
                src="/images/index/hero.jpg"
                alt="Angus Blomley"
                width={1080}
                height={1078}
                priority
                sizes="(max-width: 640px) 256px, 420px"
                className="rounded-2xl shadow-xl object-cover w-[420px] h-[420px] max-xl:w-[360px] max-xl:h-[360px] max-sm:w-64 max-sm:h-64"
              />
            </div>
          </article>
        </main>
      </section>

      <section id="how-i-work" className="py-16 max-md:py-10">
        <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
          <h2 className="text-2xl font-semibold mb-8 font-ibmPlexMono">
            How I work
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 list-none">
            {howIWork.map((item, i) => (
              <li key={item.title}>
                <Reveal
                  delay={(i % 2) * 80}
                  className="h-full bg-gray-100 dark:bg-white/5 p-5 sm:p-6 rounded-xl"
                >
                  <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
                  <p className="opacity-70">{item.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="experience" className="py-16 max-md:py-10">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <h2 className="text-2xl font-semibold mb-10 font-ibmPlexMono">
            Experience
          </h2>
          <Timeline>
            <ExperienceCard
              title="Serval"
              role="AI Systems Engineer · Independent"
              dates="Dec 2026 - Present"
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
              Building my own products with agentic workflows. Serval is a
              Chrome and Firefox extension that counts the hours of a language
              you actually listened to. A very small specialised speech model
              (22 MB) identifies the spoken language on the device across 105
              languages, with no server and no account.
            </ExperienceCard>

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
              tests.
            </ExperienceCard>

            <ExperienceCard
              title="Vocabo"
              role="Full Stack Developer · Compute and Cultivate"
              dates="Apr 2024 - Dec 2026"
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

            <ExperienceCard
              title="Open Fern Studio"
              role="Front End Developer · Contract"
              dates="Feb 2024 - Apr 2024"
              href="/work/openfern"
              media={
                <BrowserFrame>
                  <Image
                    alt="Open Fern Studio website"
                    src="/images/work/openfern.png"
                    width={1102}
                    height={703}
                    className="w-full aspect-video object-cover object-top"
                  />
                </BrowserFrame>
              }
            >
              Created a responsive and SEO-optimized business website with
              modern design and animations for a social media marketing
              agency.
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

      <EducationSection />

      <ContactSection />

      <ScrollTopButton />
    </>
  );
}
