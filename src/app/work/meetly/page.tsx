/* eslint-disable react/no-unescaped-entities */
import type { Metadata } from "next";
import {
  ProjectPage,
  ProjectSection,
  ProjectVideo,
  TechIcons,
} from "@/components/work/ProjectPage";
import { MeetlyFlow } from "@/components/work/MeetlyFlow";

export const metadata: Metadata = {
  title: { absolute: "Meetly case study: find the central train station between two addresses" },
  description:
    "Meetly is a web app that finds the central train station between two addresses, to make meeting by public transport easier. How it was built.",
  alternates: { canonical: "https://www.angusblomley.com/work/meetly" },
  openGraph: {
    title: "Meetly case study: find the central train station between two addresses",
    description:
      "Meetly is a web app that finds the central train station between two addresses, to make meeting by public transport easier. How it was built.",
    url: "https://www.angusblomley.com/work/meetly",
  },
};

export default function Meetly() {
  return (
    <ProjectPage
      title="Meetly - Meeting Scheduler"
      links={[
        { href: "https://meetly-zeta.vercel.app/", label: "Live Site", kind: "live" },
        { href: "https://github.com/AngusBlomley/Meetly", label: "GitHub", kind: "github" },
      ]}
      media={<ProjectVideo src="/videos/meetly.mp4" title="Meetly demo" />}
    >
            <ProjectSection title="Project Overview">
              <p>
                Meetly is a practical web application designed to simplify
                meeting arrangements by finding the central train station
                between two specified addresses. It's ideal for users needing to
                find a mutually convenient public transport location.
              </p>
            </ProjectSection>

          <ProjectSection title="Simplified Data Flow">
            <div className="max-w-3xl mx-auto my-10">
              <MeetlyFlow />
            </div>
          </ProjectSection>

            <ProjectSection title="Technical Overview">
              <p className="mb-4">
                This project integrates frontend technologies with external APIs
                to provide a location-based service. Built using Next.js for
                server-side rendering benefits and React for the UI, it
                leverages the Google Maps API for geocoding addresses,
                calculating midpoints, and finding nearby train stations.
              </p>

              <h3 className="text-xl font-semibold mb-2">
                Architecture & Stack
              </h3>
              <ul className="list-disc list-inside space-y-1 mb-4">
                <li>
                  <strong>Framework:</strong> Next.js (React)
                </li>
                <li>
                  <strong>Language:</strong> TypeScript
                </li>
                <li>
                  <strong>API Integration:</strong> Google Maps API (Geocoding,
                  Places)
                </li>
                <li>
                  <strong>HTTP Client:</strong> Axios
                </li>
                <li>
                  <strong>Styling:</strong> Tailwind CSS
                </li>
                <li>
                  <strong>Deployment:</strong> Vercel
                </li>
              </ul>

              <h3 className="text-xl font-semibold mb-2">Core Functionality</h3>
              <ul className="list-disc list-inside space-y-1">
                <li>Input fields for two addresses.</li>
                <li>
                  Midpoint calculation between the two geocoded addresses.
                </li>
                <li>
                  Finding the nearest train station to the calculated midpoint
                  using Google Places API.
                </li>
                <li>
                  Displaying the resulting station and route on an interactive
                  Google Map.
                </li>
                <li>
                  Dynamic map visibility (initially blurred/hidden, revealed on
                  submit).
                </li>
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
                    { src: "/images/icons/maps2.png", alt: "Google Maps API" },
                    { src: "/images/icons/axios.webp", alt: "Axios" },
                  ]}
                />
              </div>
            </ProjectSection>
    </ProjectPage>
  );
}
