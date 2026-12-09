import Link from "next/link";
import Image from "next/image";
import { FaArrowRight } from "react-icons/fa";
import { ContactSection } from "@/components/home/ContactSection";
import { AREAS } from "@/lib/business";

export const metadata = {
  alternates: { canonical: "https://www.angusblomley.com" },
};

/**
 * The home page has one job: say who I am and send each kind of visitor to
 * the page written for them. Everything else lives on those two pages.
 */
const doors = [
  {
    href: "/websites",
    audience: "For local businesses",
    title: "Web design and SEO",
    text: `A website that gets you found on Google, for one fixed price. ${AREAS.slice(0, -1).join(", ")} and ${AREAS[AREAS.length - 1]}.`,
    action: "See how it works",
  },
  {
    href: "/contract",
    audience: "For companies and teams",
    title: "Contract software development",
    text: "AI systems that pair agents with specialised models, and the full-stack products around them.",
    action: "See my experience",
  },
];

export default function HomePage() {
  return (
    <>
      <main
        className="container mx-auto px-4 sm:px-6 max-w-5xl pt-36 pb-24"
        aria-label="Introduction"
      >
        <div className="flex flex-col-reverse md:flex-row md:items-center gap-10 md:gap-16">
          <div className="flex-1 min-w-0">
        <p className="font-ibmPlexMono text-sm tracking-wide uppercase opacity-60">
          Software developer · Bangor, Co. Down
        </p>
        <h1 className="mt-3 font-ibmPlexMono italic text-4xl sm:text-5xl font-medium">
          Angus Blomley
        </h1>
        <p className="mt-5 text-lg opacity-80">
          I do two kinds of work. Pick the one you&apos;re here for.
        </p>
          </div>
          <div className="flex-none max-md:pl-2">
            <Image
              src="/images/about/portrait.jpeg"
              alt="Angus Blomley"
              width={460}
              height={460}
              priority
              sizes="(max-width: 768px) 176px, 256px"
              className="rounded-full object-cover w-44 h-44 md:w-64 md:h-64 ring-1 ring-black/10 dark:ring-white/15 ring-offset-8 ring-offset-theme-bg-light dark:ring-offset-theme-bg-dark"
            />
          </div>
        </div>

        <ul className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-6 list-none">
          {doors.map((door) => (
            <li key={door.href}>
              <Link
                href={door.href}
                className="group flex flex-col h-full rounded-xl p-6 sm:p-8 bg-black/[0.03] dark:bg-white/5 hover:bg-black/[0.06] dark:hover:bg-white/10 transition-colors"
              >
                <span className="font-ibmPlexMono text-xs tracking-wide uppercase opacity-60">
                  {door.audience}
                </span>
                <span className="mt-2 text-xl font-medium font-ibmPlexMono">
                  {door.title}
                </span>
                <span className="mt-3 opacity-70">{door.text}</span>
                <span className="mt-auto pt-6 inline-flex items-center gap-2 text-sm font-medium">
                  {door.action}
                  <FaArrowRight
                    aria-hidden="true"
                    className="text-xs transition-transform group-hover:translate-x-1"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </main>

      <ContactSection />
    </>
  );
}
