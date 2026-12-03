import Image from "next/image";
import { FaExternalLinkAlt } from "react-icons/fa";

const OxfordCompass = () => {
  return (
    <main className="min-h-screen pt-20 bg-theme-bg-light dark:bg-theme-bg-dark text-theme-text-light dark:text-theme-text-dark">
      <div className="container mx-auto px-4 pt-8">
        <h1 className="text-3xl sm:text-4xl font-bold mb-6 text-center font-ibmPlexMono italic">
          Oxford Compass - Events Aggregator
        </h1>

        <div className="flex flex-col sm:flex-row justify-center gap-4 mb-8 w-full max-w-md mx-auto">
          <a
            href="https://www.oxfordcompass.org"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-4 py-2 border border-gray-300 dark:border-gray-600 text-sm font-medium rounded-md hover:bg-gray-100 dark:hover:bg-white/10 transition-colors w-full sm:w-auto font-ibmPlexMono"
            aria-label="oxfordcompass.org (opens in a new tab)"
          >
            <FaExternalLinkAlt className="mr-2 w-3 h-3 opacity-60" aria-hidden="true" />
            oxfordcompass.org
          </a>
        </div>

        <div className="mb-8 max-w-4xl mx-auto">
          <div className="rounded-lg overflow-hidden shadow-xl">
            <Image
              src="/images/work/oxfordcompass.png"
              alt="Oxford Compass website home page"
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
              Oxford Compass is a what&apos;s-on site for Oxford and Oxfordshire that puts community, family and free events first. It gathers listings from hundreds of local venue and community websites into one place. I worked on it in 2026 at Compute and Cultivate, in a two-person team.
            </p>
          </section>

          <section>
            <h2 className="text-xl sm:text-2xl font-semibold mb-3 font-ibmPlexMono">
              What I Did
            </h2>
            <ul className="list-disc ml-5 space-y-1">
              <li>Built automated data collection across hundreds of sources.</li>
              <li>Added monitoring, with AI agents that keep the collection running.</li>
              <li>Evaluated AI models for the pipeline.</li>
              <li>Set up CI with end-to-end tests on every change.</li>
            </ul>
          </section>
        </div>
      </div>
    </main>
  );
};

export default OxfordCompass;
