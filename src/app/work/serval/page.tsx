/* eslint-disable react/no-unescaped-entities */
import {
  ProjectPage,
  ProjectSection,
  ProjectImage,
} from "@/components/work/ProjectPage";
import { ServalFlow } from "@/components/work/ServalFlow";

export default function Serval() {
  return (
    <ProjectPage
      title="Serval - Browser Extension"
      links={[{ href: "https://servalinput.com", label: "servalinput.com", kind: "live" }]}
      media={
        <ProjectImage
          src="/images/work/serval.png"
          alt="Serval website home page"
          width={1440}
          height={810}
        />
      }
    >
          <ProjectSection title="Project Overview">
            <p>
              Serval is my own product: a Chrome and Firefox extension that counts comprehensible input, the hours of a language you actually listened to, instead of the minutes a video was open. It is free, needs no account, and runs on YouTube, Twitch, Netflix and six more sites.
            </p>
          </ProjectSection>

      <ProjectSection title="How The Data Flows">
        <div className="max-w-2xl mx-auto mt-5">
          <ServalFlow />
        </div>
      </ProjectSection>

          <ProjectSection title="How It Works">
            <ul className="list-disc ml-5 space-y-1">
              <li><strong>Honest counting:</strong> time comes from the video itself, so ads, pauses, seeking and buffering are left out, and a hidden tab still counts.</li>
              <li><strong>Language detection on the device:</strong> a very small speech model, about 22 MB, ships inside the extension and runs with ONNX Runtime and WebAssembly. It covers 105 languages, needs no separate download, and no audio leaves the machine.</li>
              <li><strong>One panel:</strong> a React side panel with today, progress over time, streaks and settings.</li>
              <li><strong>Your data stays yours:</strong> history lives in the browser, with backup, restore and CSV export.</li>
            </ul>
          </ProjectSection>

          <ProjectSection title="What I Did">
            <p>
              Everything: product decisions, the extension, the website, analytics, search indexing and the store listings. I built it with agentic workflows in Claude Code, and tested candidate language detectors on real video audio before choosing one.
            </p>
          </ProjectSection>
    </ProjectPage>
  );
}
