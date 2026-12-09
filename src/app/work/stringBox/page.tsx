/* eslint-disable react/no-unescaped-entities */
import type { Metadata } from "next";
import {
  ProjectPage,
  ProjectSection,
  ProjectVideo,
  TechIcons,
} from "@/components/work/ProjectPage";
import { StringBoxFlow } from "@/components/work/StringBoxFlow";

export const metadata: Metadata = {
  title: { absolute: "StringBox case study: a booking website for a County Down racquet restringing business" },
  description:
    "The website I built for StringBox, a mail-in tennis racquet restringing service: online ordering, prices and string information, built with Next.js.",
  alternates: { canonical: "https://www.angusblomley.com/work/stringBox" },
  openGraph: {
    title: "StringBox case study: a booking website for a County Down racquet restringing business",
    description:
      "The website I built for StringBox, a mail-in tennis racquet restringing service: online ordering, prices and string information, built with Next.js.",
    url: "https://www.angusblomley.com/work/stringBox",
  },
};

export default function StringBox() {
  return (
    <ProjectPage
      title="StringBox - Racket Ecommerce and Trade"
      links={[
        { href: "https://stringbox.co.uk", label: "Live Site", kind: "live" },
        { href: "https://github.com/AngusBlomley/string-box", label: "GitHub", kind: "github" },
      ]}
      media={<ProjectVideo src="/videos/stringBoxWeb.mp4" title="String Box demo" />}
    >
          <ProjectSection title="Project Overview">
            <p>
              String Box is a convenient mail-in racquet stringing service
              catering to tennis players. Leveraging 40 years of professional
              hand-stringing experience, the service aims to improve racquet
              performance and longevity. Users can place orders online, send in
              their racquets, and receive them back freshly strung with
              high-quality strings.
            </p>
          </ProjectSection>

          <ProjectSection title="Simplified Data Flow">
            <div className="max-w-3xl mx-auto my-10">
              <StringBoxFlow />
            </div>
          </ProjectSection>

          <ProjectSection title="Technical Details">
            <p className="mb-4">
              Built with Next.js and JavaScript, this project features a
              responsive frontend styled with Tailwind CSS. It includes user
              authentication, an ordering system with Vercel Serverless Functions,
              and content management for service details and string types.
            </p>

            <h3 className="text-xl font-semibold mb-2">Architecture</h3>
            <ul className="list-disc list-inside space-y-1 mb-4">
              <li>Next.js (React Framework)</li>
              <li>JavaScript</li>
              <li>Tailwind CSS</li>
              <li>Vercel (Deployment & Serverless Functions)</li>
            </ul>

            <h3 className="text-xl font-semibold mb-2">Key Features</h3>
            <ul className="list-disc list-inside space-y-1">
              <li>Online ordering system for racquet stringing.</li>
              <li>Mail-in service model.</li>
              <li>
                Display of various string types and information (Polyester,
                Solid Core, Multi Fiber, Natural Gut).
              </li>
              <li>User authentication (Login/Sign Up).</li>
              <li>Shopping cart functionality.</li>
              <li>Contact form.</li>
            </ul>
          </ProjectSection>
          <div className="mt-6">
            <h3 className="text-xl font-semibold mb-2">Tech Stack</h3>
            <TechIcons
                  icons={[
                    { src: "/images/icons/next.webp", alt: "Next.js" },
                    { src: "/images/icons/react.webp", alt: "React" },
                    { src: "/images/icons/js.webp", alt: "JavaScript" },
                    { src: "/images/icons/tailwind.webp", alt: "Tailwind CSS" },
                  ]}
                />
          </div>
    </ProjectPage>
  );
}
