/* eslint-disable react/no-unescaped-entities */
import {
  ProjectPage,
  ProjectSection,
  ProjectVideo,
  TechIcons,
} from "@/components/work/ProjectPage";
import { VocaboFlow } from "@/components/work/VocaboFlow";

export default function Vocabo() {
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
