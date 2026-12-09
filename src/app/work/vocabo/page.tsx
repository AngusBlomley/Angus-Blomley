/* eslint-disable react/no-unescaped-entities */
import type { Metadata } from "next";
import {
  ProjectPage,
  ProjectSection,
  ProjectVideo,
  TechIcons,
} from "@/components/work/ProjectPage";
import { VocaboFlow } from "@/components/work/VocaboFlow";
import { getChromeStoreStats } from "@/lib/chromeStoreStats";

export const metadata: Metadata = {
  title: { absolute: "Vocabo case study: a Chrome extension for language learners" },
  description:
    "How I built Vocabo, a Chrome extension for learning vocabulary in the browser, as its sole developer, and took its site from about 40 to 880 Google clicks a month.",
  alternates: { canonical: "https://www.angusblomley.com/work/vocabo" },
  openGraph: {
    title: "Vocabo case study: a Chrome extension for language learners",
    description:
      "How I built Vocabo, a Chrome extension for learning vocabulary in the browser, as its sole developer, and took its site from about 40 to 880 Google clicks a month.",
    url: "https://www.angusblomley.com/work/vocabo",
  },
};

// Rebuilt at most once a day, so the Chrome Web Store figures stay current.
export const revalidate = 86400;

export default async function Vocabo() {
  const stats = await getChromeStoreStats();

  return (
    <ProjectPage
      title="Vocabo - Chrome Extension"
      links={[
        {
          href: "https://chromewebstore.google.com/detail/vocabo/jkidhonedioaomijgdccandhiffoiheb",
          label: "Chrome Store",
          kind: "chrome",
        },
      ]}
      privateNote="Private (Active Product)"
      media={<ProjectVideo src="/videos/vocabo.mp4" title="Vocabo Chrome Extension Demo" />}
    >
            <ProjectSection title="Project Overview">
              <p>
                Vocabo is a Chrome extension for language learners, enabling
                real-time translation, vocabulary management, and spaced repetition
                learning directly within the browser. It uses JavaScript for DOM
                manipulation, dynamically identifying and translating words based
                on the user&apos;s custom word bank.
              </p>
            </ProjectSection>

      <ProjectSection title="Results">
        <ul className="list-disc ml-5 space-y-1">
          <li>
            {stats.users.toLocaleString("en-GB")} weekly users and a{" "}
            {stats.rating.toFixed(1)}★ rating on the Chrome Web Store (live
            figures).
          </li>
          <li>
            Tracked active users grew almost tenfold between January and
            November 2026.
          </li>
          <li>
            Organic search for vocabo.io grew from about 40 to 880 clicks a
            month, and from under 1,000 to 105,000 impressions a month,
            between December 2025 and December 2026.
          </li>
          <li>Users saved more than 26,000 words in the last year.</li>
        </ul>
        <p className="mt-2 text-sm opacity-70">
          Search figures from Google Search Console and usage figures from
          PostHog, December 2026.
        </p>
      </ProjectSection>

      <ProjectSection title="Simplified Data Flow">
        <div className="max-w-3xl mx-auto my-10">
          <VocaboFlow />
        </div>
      </ProjectSection>

            <ProjectSection title="Technical Overview">
              <p className="mb-4">
                This project demonstrates expertise in Chrome extension
                development (Manifest V3), complex JavaScript logic including
                DOM manipulation (Mutation Observers, Regex), and build tooling
                integration.
              </p>
              <h3 className="text-lg sm:text-xl font-semibold mb-2">
                Chrome Extension Environments
              </h3>
              <ul className="list-disc ml-5 space-y-1 mb-4">
                <li>
                  <strong>Content script:</strong> Directly interacts with the
                  DOM (uses JavaScript) of the current webpage by injecting a
                  shadow DOM, allowing it to read and edit elements from the
                  page.
                </li>
                <li>
                  <strong>Content UI script:</strong> Indirectly interacts with
                  the DOM (uses React). We create a shadow DOM or React portal,
                  and render content in the <code>document.body</code> without
                  the native code colliding with the injected content script.
                </li>
                <li>
                  <strong>Popup:</strong> The main user interface (built with
                  React) that appears when clicking the extension icon. Provides
                  vocabulary management, learning statistics, settings
                  configuration, and serves as the central hub for all extension
                  features in an isolated environment.
                </li>
              </ul>
              <h3 className="text-lg sm:text-xl font-semibold mb-2">
                Architecture & Stack
              </h3>
              <ul className="list-disc list-inside space-y-1 mb-4">
                <li>
                  <strong>Frontend:</strong> React (injected dynamically),
                  Content Scripts
                </li>
                <li>
                  <strong>Build Tools:</strong> Vite, pnpm, Turbo (HMR)
                </li>
                <li>
                  <strong>Extension Specifics:</strong> Manifest V3, Chrome
                  Local Storage
                </li>
                <li>
                  <strong>Backend:</strong> Node.js/Express, Google App Engine
                </li>
              </ul>

              <h3 className="text-lg sm:text-xl font-semibold mb-2">
                Core Functionality
              </h3>
              <ul className="list-disc list-inside space-y-1">
                <li>Real-time text translation on web pages.</li>
                <li>Vocabulary management system (saving words).</li>
                <li>Spaced repetition learning integration.</li>
                <li>Cross-browser synchronization via Express backend.</li>
                <li>Offline functionality (using local storage).</li>
              </ul>

              <div className="mt-6">
                <h3 className="text-lg sm:text-xl font-semibold mb-2">
                  Technologies Used
                </h3>
                <TechIcons
                  icons={[
                    { src: "/images/icons/react.webp", alt: "React" },
                    { src: "/images/icons/js.webp", alt: "JavaScript" },
                    { src: "/images/icons/tailwind.webp", alt: "Tailwind CSS" },
                    { src: "/images/icons/posthog.jpeg", alt: "PostHog" },
                    { src: "/images/icons/appEngine.webp", alt: "Google App Engine" },
                  ]}
                />
              </div>
            </ProjectSection>
    </ProjectPage>
  );
}
