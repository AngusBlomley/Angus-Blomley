"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView, Variants } from "framer-motion";
import { FaArrowUp, FaExternalLinkAlt } from "react-icons/fa";
import Link from "next/link";
import Image from "next/image";
import {
  workLinksData,
  earlierWorkLinksData,
  profileLinksData,
} from "../constants";
import Button from "@/components/common/Button";
import { EducationSection } from "@/components/home/EducationSection";
import { ContactSection } from "@/components/home/ContactSection";
import { BrowserWindowHeader } from "@/components/common/BrowserWindowHeader";
import { useScrollToTop } from "@/hooks/useScrollToTop";
import { VocaboMiniWebsite } from "@/components/work/VocaboMiniWebsite";

const howIWork = [
  {
    title: "Agents in parallel",
    text: "Claude Code every day, with several agents working at once across separate checkouts of the same project.",
  },
  {
    title: "Real data first",
    text: "MCP servers for analytics, search and database data, so agents read what is actually happening before they decide.",
  },
  {
    title: "Guardrails in code",
    text: "Hooks that block risky actions, and tests that must fail if a bug comes back.",
  },
  {
    title: "My own tooling",
    text: "A background browser that agents drive without interrupting me, and local models running on my own hardware.",
  },
];

function HomePage() {
  // Custom hooks
  const { showScrollTop, scrollToTop } = useScrollToTop();

  const [chromeUsers, setChromeUsers] = useState<number | null>(null);
  const [chromeRating, setChromeRating] = useState<number | null>(null);

  useEffect(() => {
    fetch("/api/chrome-stats")
      .then((res) => res.json())
      .then((data) => {
        setChromeUsers(data.users);
        setChromeRating(data.rating);
      })
      .catch(() => {});
  }, []);

  const contractDates = "Jan 2025 - Jan 2026";

  // Animation refs and variants
  const expRef = useRef(null);
  const expInView = useInView(expRef, { once: true, amount: 0.2 });

  const parentVariants: Variants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      },
    },
  };

  const cardVariantsLeft: Variants = {
    hidden: { opacity: 0, x: -60 },
    show: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const cardVariantsRight: Variants = {
    hidden: { opacity: 0, x: 60 },
    show: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <>
      <section
        className="section flex lg:mt-12 justify-center lg:items-center w-full lg:h-screen"
        role="region"
        aria-label="Introduction"
      >
        <main className="max-lg:mt-20 max-lg:w-screen max-sm:w-full max-lg:px-4">
          <article className="grid grid-cols-2 max-md:grid-cols-1">
            <div className="max-md:mx-auto max-md:w-96 max-sm:w-72">
              <h1 className="font-ibmPlexMono italic mb-2 text-xl md:text-2xl">
                Angus Blomley
              </h1>
              <h2 className="w-full mb-4 text-lg md:text-lg opacity-80">
                AI Systems Engineer
              </h2>
              <p className="mb-6 max-w-sm text-[0.95em] opacity-80">
                I build agent pipelines and the full-stack products around
                them.{" "}
                <Link href="/#contact" className="underline underline-offset-4 hover:opacity-100">
                  Available for contract work
                </Link>
                .
              </p>

              <div id="links" className="grid grid-cols-1 mb-20">
                <h3 className="font-ibmPlexMono mb-2">Work:</h3>
                {workLinksData.map((link) => (
                  <Link
                    key={link.text}
                    href={link.href}
                    className="text-[0.9em] p-1 px-2 rounded-md -ml-2 w-fit hover:bg-white/10 dark:hover:bg-white/20"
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
                      className="text-[0.9em] p-1 px-2 rounded-md -ml-2 w-fit hover:bg-white/10 dark:hover:bg-white/20 flex items-center gap-1.5"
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
                className="rounded-2xl shadow-xl object-cover w-[420px] h-[420px] max-xl:w-[360px] max-xl:h-[360px] max-sm:w-64 max-sm:h-64"
              />
            </div>
          </article>
        </main>
      </section>

      <section
        id="experience"
        className="py-32 max-md:py-12 overflow-hidden bg-theme-bg-light dark:bg-theme-bg-dark text-theme-text-light dark:text-theme-text-dark"
      >
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <motion.div
            ref={expRef}
            variants={parentVariants}
            initial="hidden"
            animate={expInView ? "show" : "hidden"}
            className="space-y-32 max-md:space-y-16"
          >
            {/* 1. Independent: Serval (current) */}
            <motion.div
              variants={cardVariantsLeft}
              className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center"
            >
              <div className="w-full lg:w-7/12">
                <Link href="/work/serval">
                  <div className="w-full rounded-lg overflow-hidden shadow-xl hover:brightness-[0.8] transition">
                    <BrowserWindowHeader />
                    <div className="relative">
                      <Image
                        alt="Serval website"
                        src="/images/work/serval.png"
                        width={1440}
                        height={810}
                        className="w-full h-auto rounded-b-lg"
                      />
                    </div>
                  </div>
                </Link>
              </div>
              <div className="w-full lg:w-5/12 lg:pl-4 max-w-xl mt-8 lg:mt-0">
                <h3 className="text-2xl font-semibold mb-2">
                  AI Systems Engineer
                </h3>
                <p className="mb-4 text-base opacity-90">
                  Independent
                  <br />
                  Dec 2026 - Present
                </p>
                <p className="text-base">
                  Building my own products with agentic workflows. Serval is a
                  Chrome and Firefox extension that counts the hours of a
                  language you actually listened to. It identifies the spoken
                  language on the device across 105 languages, with no server
                  and no account.
                </p>
                <div className="flex gap-3 mt-4">
                  <Button
                    href="/work/serval"
                    ariaLabel="See more about Serval"
                  >
                    See More
                  </Button>
                </div>
              </div>
            </motion.div>

            {/* 2. Oxford Compass (2026) */}
            <motion.div
              variants={cardVariantsRight}
              className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center"
            >
              <div className="w-full lg:w-5/12 order-2 lg:order-1">
                <h3 className="text-2xl font-semibold mb-2">
                  Software Engineer
                </h3>
                <p className="mb-4 text-base opacity-90">
                  Oxford Compass · Compute and Cultivate
                  <br />
                  2026
                </p>
                <p className="text-base">
                  Built automated data collection across hundreds of sources
                  for a local events aggregator, in a two-person team, with
                  monitoring and AI agents that keep it running. Evaluated AI
                  models for the pipeline and set up CI with end-to-end tests.
                </p>
                <div className="flex gap-3 mt-4">
                  <Button
                    href="/work/oxfordCompass"
                    ariaLabel="See more about Oxford Compass"
                  >
                    See More
                  </Button>
                </div>
              </div>
              <div className="w-full lg:w-7/12 order-1 lg:order-2">
                <Link href="/work/oxfordCompass">
                  <div className="w-full rounded-lg overflow-hidden shadow-xl hover:brightness-[0.8] transition">
                    <BrowserWindowHeader />
                    <div className="relative">
                      <Image
                        alt="Oxford Compass website"
                        src="/images/work/oxfordcompass.png"
                        width={1440}
                        height={810}
                        className="w-full h-auto rounded-b-lg"
                      />
                    </div>
                  </div>
                </Link>
              </div>
            </motion.div>

            {/* 3. Vocabo (Apr 2024 - Dec 2026) */}
            <motion.div
              variants={cardVariantsLeft}
              className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center"
            >
              <div className="w-full lg:w-7/12">
                <Link href="/work/vocabo">
                  <div className="w-full rounded-lg overflow-hidden shadow-xl hover:brightness-[0.8] transition">
                    <BrowserWindowHeader />
                    <div className="relative aspect-video overflow-hidden">
                      <VocaboMiniWebsite />
                    </div>
                  </div>
                </Link>
              </div>
              <div className="w-full lg:w-5/12 lg:pl-4 max-w-xl mt-8 lg:mt-0">
                <h3 className="text-2xl font-semibold mb-2">
                  Full Stack Developer
                </h3>
                <p className="mb-4 text-base opacity-90">
                  Vocabo · Compute and Cultivate
                  <br />
                  Apr 2024 - Dec 2026
                </p>
                <p className="text-base">
                  Sole developer on a Chrome extension for vocabulary learning:{" "}
                  {chromeUsers ?? "850+"} users, {chromeRating ? chromeRating.toFixed(1) : "4.7"}★,
                  249+ languages. Express.js backend on Google App Engine, a
                  pnpm and Turborepo monorepo, and PostHog and Search Console
                  connected to the codebase through MCP.
                </p>
                <div className="flex gap-3 mt-4">
                  <Button
                    href="/work/vocabo"
                    ariaLabel="See more about Vocabo project"
                  >
                    See More
                  </Button>
                </div>
              </div>
            </motion.div>

            {/* 4. Field engineering app (Jan 2025 - Jan 2026) */}
            <motion.div
              variants={cardVariantsLeft}
              className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center"
            >
              <div className="w-full lg:w-7/12">
                <div className="mx-auto w-full max-w-sm rounded-2xl overflow-hidden border-[6px] border-gray-800 dark:border-gray-600 shadow-xl">
                  <Image
                    alt="Timesheet screen from the field engineering app"
                    src="/images/work/field-app.png"
                    width={1000}
                    height={1100}
                    className="w-full h-auto"
                  />
                </div>
              </div>
              <div className="w-full lg:w-5/12 lg:pl-4 max-w-xl mt-8 lg:mt-0">
                <h3 className="text-2xl font-semibold mb-2">
                  React Native Developer
                </h3>
                <p className="mb-4 text-base opacity-90">
                  Compute and Cultivate
                  <br />
                  Contract Position • {contractDates}
                </p>
                <p className="text-base">
                  Developed a React Native mobile application for field
                  engineers, significantly improving site visit efficiency and
                  data management.
                </p>
              </div>
            </motion.div>

            {/* 5. Open Fern (Feb 2024 - Apr 2024) */}
            <motion.div
              variants={cardVariantsLeft}
              className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center"
            >
              <div className="w-full lg:w-5/12 order-2 lg:order-1">
                <h3 className="text-2xl font-semibold mb-2">
                  Front End Developer
                </h3>
                <p className="mb-4 text-base opacity-90">
                  Open Fern Studio
                  <br />
                  Contract Position • Feb 2024 - Apr 2024
                </p>
                <p className="text-base">
                  Created a responsive and SEO-optimized business website with
                  modern design and animations for a social media marketing
                  agency.
                </p>
                <div className="flex gap-3 mt-4">
                  <Button
                    href="/work/openfern"
                    ariaLabel="See more about Open Fern Studio project"
                  >
                    See More
                  </Button>
                </div>
              </div>
              <div className="w-full lg:w-7/12 order-1 lg:order-2">
                <Link href="/work/openfern">
                  <div className="w-full rounded-lg overflow-hidden shadow-xl hover:brightness-[0.8] transition">
                    <BrowserWindowHeader />
                    <div className="relative">
                      <Image
                        id="openfern"
                        alt="Open Fern Studio Website"
                        src="/images/work/openfern.png"
                        width={1102}
                        height={703}
                        className="w-full h-auto rounded-b-lg"
                      />
                    </div>
                  </div>
                </Link>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section
        id="how-i-work"
        className="pb-32 max-md:pb-16 bg-theme-bg-light dark:bg-theme-bg-dark text-theme-text-light dark:text-theme-text-dark"
      >
        <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
          <h2 className="text-2xl font-semibold mb-8 font-ibmPlexMono">
            How I work
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 list-none">
            {howIWork.map((item) => (
              <li
                key={item.title}
                className="bg-gray-100 dark:bg-white/5 p-5 sm:p-6 rounded-xl"
              >
                <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
                <p className="opacity-70">{item.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-sm opacity-70 font-ibmPlexMono">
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

      <button
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 p-3 rounded-full bg-theme-bg-light dark:bg-white/10 text-theme-text-light dark:text-theme-text-dark hover:bg-gray-200 dark:hover:bg-white/20 shadow-lg transition-all scale-90 z-50
          ${
            showScrollTop
              ? "opacity-70 translate-y-0"
              : "opacity-0 translate-y-20 pointer-events-none"
          }
        `}
        aria-label="Scroll to top"
      >
        <FaArrowUp size={16} aria-hidden="true" />
      </button>
    </>
  );
}

export default HomePage;
