import Image from "next/image";
import { FaExternalLinkAlt } from "react-icons/fa";

const Serval = () => {
  return (
    <main className="min-h-screen pt-20 bg-theme-bg-light dark:bg-theme-bg-dark text-theme-text-light dark:text-theme-text-dark">
      <div className="container mx-auto px-4 pt-8">
        <h1 className="text-3xl sm:text-4xl font-bold mb-6 text-center font-ibmPlexMono italic">
          Serval - Browser Extension
        </h1>

        <div className="flex flex-col sm:flex-row justify-center gap-4 mb-8 w-full max-w-md mx-auto">
          <a
            href="https://servalinput.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-4 py-2 border border-gray-300 dark:border-gray-600 text-sm font-medium rounded-md hover:bg-gray-100 dark:hover:bg-white/10 transition-colors w-full sm:w-auto font-ibmPlexMono"
            aria-label="servalinput.com (opens in a new tab)"
          >
            <FaExternalLinkAlt className="mr-2 w-3 h-3 opacity-60" aria-hidden="true" />
            servalinput.com
          </a>
        </div>

        <div className="mb-8 max-w-4xl mx-auto">
          <div className="rounded-lg overflow-hidden shadow-xl">
            <Image
              src="/images/work/serval.png"
              alt="Serval website home page"
              width={1440}
              height={810}
              className="w-full h-auto"
              priority
            />
          </div>
        </div>

        <div className="max-w-4xl mx-auto space-y-8 font-karla px-2 sm:px-4">
          <section>
            <h2 className="text-xl sm:text-2xl font-semibold mb-3 font-ibmPlexMono">
              Project Overview
            </h2>
            <p>
              Serval is my own product: a Chrome and Firefox extension that counts comprehensible input, the hours of a language you actually listened to, instead of the minutes a video was open. It is free, needs no account, and runs on YouTube, Twitch, Netflix and six more sites.
            </p>
          </section>

          <section>
            <h2 className="text-xl sm:text-2xl font-semibold mb-3 font-ibmPlexMono">
              How It Works
            </h2>
            <ul className="list-disc ml-5 space-y-1">
              <li><strong>Honest counting:</strong> time comes from the video itself, so ads, pauses, seeking and buffering are left out, and a hidden tab still counts.</li>
              <li><strong>Language detection on the device:</strong> a speech language-identification model runs inside the extension with ONNX Runtime and WebAssembly. It covers 105 languages, and no audio leaves the machine.</li>
              <li><strong>One panel:</strong> a React side panel with today, progress over time, streaks and settings.</li>
              <li><strong>Your data stays yours:</strong> history lives in the browser, with backup, restore and CSV export.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl sm:text-2xl font-semibold mb-3 font-ibmPlexMono">
              What I Did
            </h2>
            <p>
              Everything: product decisions, the extension, the website, analytics, search indexing and the store listings. I built it with agentic workflows in Claude Code, and tested candidate language detectors on real video audio before choosing one.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
};

export default Serval;
