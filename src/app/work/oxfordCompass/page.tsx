import {
  ProjectPage,
  ProjectSection,
  ProjectImage,
} from "@/components/work/ProjectPage";
import { OxfordCompassFlow } from "@/components/work/OxfordCompassFlow";

export default function OxfordCompass() {
  return (
    <ProjectPage
      title="Oxford Compass - Events Aggregator"
      links={[{ href: "https://www.oxfordcompass.org", label: "oxfordcompass.org", kind: "live" }]}
      media={
        <ProjectImage
          src="/images/work/oxfordcompass.png"
          alt="Oxford Compass website home page"
          width={1440}
          height={810}
        />
      }
    >
      <ProjectSection title="Project Overview">
        <p>
          Oxford Compass is a what&apos;s-on site for Oxford and Oxfordshire
          that puts community, family and free events first. It gathers
          listings from hundreds of local venue and community websites into
          one place. I worked on it in 2026 as an AI systems engineer at
          Compute and Cultivate, in a two-person team.
        </p>
      </ProjectSection>

      <ProjectSection title="Simplified Data Flow">
        <div className="max-w-3xl mx-auto my-10">
          <OxfordCompassFlow />
        </div>
      </ProjectSection>

      <ProjectSection title="What I Did">
        <ul className="list-disc ml-5 space-y-1">
          <li>Built automated data collection across hundreds of sources.</li>
          <li>
            Paired AI agents with specialised models, each chosen for one job
            in the pipeline, instead of one general model for everything.
          </li>
          <li>Evaluated candidate models on the same task before choosing.</li>
          <li>Added monitoring, with agents that keep the collection running.</li>
          <li>Set up CI with end-to-end tests on every change.</li>
        </ul>
      </ProjectSection>
    </ProjectPage>
  );
}
