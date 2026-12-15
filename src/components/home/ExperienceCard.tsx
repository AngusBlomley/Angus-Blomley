import Link from "next/link";
import type { ReactNode } from "react";
import Button from "@/components/common/Button";
import { BrowserWindowHeader } from "@/components/common/BrowserWindowHeader";
import { Reveal } from "@/components/common/Reveal";

/** A screenshot dressed as a browser window. */
export function BrowserFrame({ children }: { children: ReactNode }) {
  return (
    <div className="w-full rounded-lg overflow-hidden shadow-xl">
      <BrowserWindowHeader />
      {children}
    </div>
  );
}

/**
 * One entry on the home page's experience timeline: a dot and the dates on
 * the line, then the write-up with its media beside it.
 */
export function ExperienceCard({
  id,
  title,
  role,
  dates,
  href,
  media,
  children,
}: {
  /** Lets other links jump to this entry. */
  id?: string;
  title: string;
  role: string;
  dates: string;
  /** The project page, when there is one. */
  href?: string;
  media: ReactNode;
  children: ReactNode;
}) {
  return (
    <li id={id} className="relative scroll-mt-28 pl-10 lg:pl-16">
      <span
        data-timeline-dot
        aria-hidden="true"
        className="absolute left-[7px] lg:left-[15px] top-[3px] h-3.5 w-3.5 rounded-full border-2 transition-colors duration-300 ring-4 ring-theme-bg-light dark:ring-theme-bg-dark border-theme-text-light bg-theme-text-light dark:border-theme-text-dark dark:bg-theme-text-dark data-[inactive]:border-gray-400 data-[inactive]:bg-theme-bg-light dark:data-[inactive]:border-gray-500 dark:data-[inactive]:bg-theme-bg-dark"
      />
      <p className="font-ibmPlexMono text-sm opacity-70 mb-4">{dates}</p>

      <Reveal className="flex flex-col lg:flex-row gap-8 lg:gap-12 lg:items-start">
        <div className="w-full lg:w-5/12 lg:flex-none">
          <h3 className="text-2xl font-semibold mb-1">{title}</h3>
          <p className="mb-4 text-base opacity-70">{role}</p>
          <p className="text-base">{children}</p>
          {href && (
            <div className="mt-4">
              <Button href={href} ariaLabel={`See more about ${title}`}>
                See More
              </Button>
            </div>
          )}
        </div>
        <div className="w-full lg:flex-1 min-w-0">
          {href ? (
            <Link
              href={href}
              aria-label={`See more about ${title}`}
              className="block hover:brightness-[0.85] transition"
            >
              {media}
            </Link>
          ) : (
            media
          )}
        </div>
      </Reveal>
    </li>
  );
}
