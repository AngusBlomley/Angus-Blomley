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

/** One entry in the home page's experience list: media beside the write-up. */
export function ExperienceCard({
  title,
  role,
  dates,
  href,
  flip = false,
  media,
  children,
}: {
  title: string;
  role: string;
  dates: string;
  /** The project page, when there is one. */
  href?: string;
  /** Put the media on the right on wide screens. */
  flip?: boolean;
  media: ReactNode;
  children: ReactNode;
}) {
  return (
    <Reveal className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center">
      <div className={`w-full lg:w-7/12 ${flip ? "lg:order-2" : ""}`}>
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
      <div className="w-full lg:w-5/12 max-w-xl">
        <h3 className="text-2xl font-semibold mb-1">{title}</h3>
        <p className="mb-4 text-base opacity-70">
          {role}
          <br />
          {dates}
        </p>
        <p className="text-base">{children}</p>
        {href && (
          <div className="mt-4">
            <Button href={href} ariaLabel={`See more about ${title}`}>
              See More
            </Button>
          </div>
        )}
      </div>
    </Reveal>
  );
}
