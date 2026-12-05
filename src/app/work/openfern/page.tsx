/* eslint-disable react/no-unescaped-entities */
import {
  ProjectPage,
  ProjectSection,
  ProjectImage,
  TechIcons,
} from "@/components/work/ProjectPage";
import { OpenFernFlow } from "@/components/work/OpenFernFlow";

export default function OpenFern() {
  return (
    <ProjectPage
      title="Open Fern Studio - Marketing Agency Website"
      links={[
        { href: "https://github.com/AngusBlomley/open-fern-studio", label: "GitHub", kind: "github" },
      ]}
      media={
        <ProjectImage
          src="/images/work/openfern.png"
          alt="Open Fern Studio Website Screenshot"
          width={1200}
          height={675}
        />
      }
    >
            <ProjectSection title="Project Overview">
              <p>
                Built a professional website for Open Fern Studio, a social media
                marketing agency specializing in video content creation. The site
                served as their primary client-facing platform, showcasing their
                portfolio and services with modern design and smooth animations.
              </p>
              <p className="mt-4">
                Hand-coded from scratch in Next.js and Tailwind, with no template
                or site builder. The site has since been taken offline, but the
                full source is on GitHub.
              </p>
            </ProjectSection>

          <ProjectSection title="Simplified Data Flow">
            <div className="max-w-3xl mx-auto my-10">
              <OpenFernFlow />
            </div>
          </ProjectSection>

            <ProjectSection title="Challenges & Solutions">
              <ul className="list-disc list-inside space-y-1">
                <li>Optimized video and image loading for fast initial page render</li>
                <li>Implemented smooth scroll-based animations without impacting performance</li>
                <li>Built a responsive layout that adapts from mobile to desktop seamlessly</li>
                <li>Set up SEO best practices to improve organic search visibility</li>
              </ul>
            </ProjectSection>

            <ProjectSection title="Technical Overview">
              <h3 className="text-xl font-semibold mb-2">
                Architecture & Stack
              </h3>
              <ul className="list-disc list-inside space-y-1 mb-4">
                <li>
                  <strong>Framework:</strong> Next.js with TypeScript
                </li>
                <li>
                  <strong>Styling:</strong> Tailwind CSS
                </li>
                <li>
                  <strong>Animation:</strong> Framer Motion
                </li>
                <li>
                  <strong>Key Features:</strong> Dynamic Routing, SEO
                  Optimization, Content Management Integration
                </li>
              </ul>

              <h3 className="text-xl font-semibold mb-2">Key Features</h3>
              <ul className="list-disc list-inside space-y-1">
                <li>Responsive design adapting to all devices</li>
                <li>Portfolio showcase with video previews</li>
                <li>Team member profiles and service descriptions</li>
                <li>Contact form with validation</li>
                <li>Deployed on Vercel with automatic CI/CD</li>
              </ul>

              <div className="mt-6">
                <h3 className="text-xl font-semibold mb-2">
                  Technologies Used
                </h3>
                <TechIcons
                  icons={[
                    { src: "/images/icons/next.webp", alt: "Next.js" },
                    { src: "/images/icons/react.webp", alt: "React" },
                    { src: "/images/icons/tailwind.webp", alt: "Tailwind CSS" },
                  ]}
                />
              </div>
            </ProjectSection>
    </ProjectPage>
  );
}
