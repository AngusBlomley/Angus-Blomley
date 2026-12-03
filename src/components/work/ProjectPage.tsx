import Image from "next/image";
import type { ReactNode } from "react";
import type { IconType } from "react-icons";
import {
  FaChrome,
  FaExternalLinkAlt,
  FaFilePdf,
  FaGithub,
  FaLock,
} from "react-icons/fa";

const linkIcons = {
  live: FaExternalLinkAlt,
  github: FaGithub,
  chrome: FaChrome,
  pdf: FaFilePdf,
};

export interface ProjectLink {
  href: string;
  label: string;
  kind: keyof typeof linkIcons;
  ariaLabel?: string;
}

/** The shared layout of every project page: title, links, media, sections. */
export function ProjectPage({
  title,
  subtitle,
  links = [],
  privateNote,
  media,
  children,
}: {
  title: string;
  subtitle?: string;
  links?: ProjectLink[];
  /** Shown as a greyed-out badge when the source is not public. */
  privateNote?: string;
  media: ReactNode;
  children: ReactNode;
}) {
  return (
    <main className="min-h-screen pt-20 bg-theme-bg-light dark:bg-theme-bg-dark text-theme-text-light dark:text-theme-text-dark">
      <div className="container mx-auto px-4 pt-8">
        <h1 className="text-3xl sm:text-4xl font-bold mb-6 text-center font-ibmPlexMono italic">
          {title}
        </h1>
        {subtitle && (
          <p className="text-center text-gray-500 dark:text-gray-400 mb-6 -mt-4">
            {subtitle}
          </p>
        )}

        {(links.length > 0 || privateNote) && (
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-8 w-full max-w-md mx-auto">
            {links.map((link, i) => {
              const Icon = linkIcons[link.kind];
              return (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.ariaLabel ?? `${link.label} (opens in a new tab)`}
                  className={`inline-flex items-center justify-center px-4 py-2 text-sm font-medium rounded-md shadow-sm transition-colors w-full sm:w-auto focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 ${
                    i === 0
                      ? "border border-transparent text-white bg-indigo-600 hover:bg-indigo-700"
                      : "border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700"
                  }`}
                >
                  <Icon className="mr-2 w-4 h-4" aria-hidden="true" />
                  {link.label}
                </a>
              );
            })}
            {privateNote && (
              <span className="inline-flex items-center justify-center px-4 py-2 border border-gray-300 dark:border-gray-600 text-sm font-medium rounded-md shadow-sm text-gray-400 dark:text-gray-500 bg-gray-100 dark:bg-gray-800 cursor-default w-full sm:w-auto">
                <FaLock className="mr-2 w-4 h-4" aria-hidden="true" />
                {privateNote}
              </span>
            )}
          </div>
        )}

        <div className="mb-8 max-w-4xl mx-auto">{media}</div>

        <div className="max-w-4xl mx-auto space-y-8 font-karla px-2 sm:px-4">
          {children}
        </div>
      </div>
    </main>
  );
}

export function ProjectSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section>
      <h2 className="text-xl sm:text-2xl font-semibold mb-3 font-ibmPlexMono">
        {title}
      </h2>
      {children}
    </section>
  );
}

export function ProjectVideo({ src, title }: { src: string; title: string }) {
  return (
    <div className="rounded-lg overflow-hidden shadow-xl aspect-video">
      <video
        title={title}
        src={src}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className="w-full h-auto"
      />
    </div>
  );
}

export function ProjectImage({
  src,
  alt,
  width,
  height,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
}) {
  return (
    <div className="rounded-lg overflow-hidden shadow-xl">
      <Image src={src} alt={alt} width={width} height={height} className="w-full h-auto" priority />
    </div>
  );
}

export interface TechIcon {
  alt: string;
  /** An image in /public, or else an icon component with its brand colour. */
  src?: string;
  icon?: IconType;
  color?: string;
}

export function TechIcons({ icons }: { icons: TechIcon[] }) {
  return (
    <div className="flex flex-wrap gap-4 items-center">
      {icons.map(({ alt, src, icon: Icon, color }) =>
        src ? (
          <Image
            key={alt}
            src={src}
            alt={alt}
            width={40}
            height={40}
            className="rounded-lg object-contain"
          />
        ) : Icon ? (
          <span
            key={alt}
            role="img"
            aria-label={alt}
            title={alt}
            className="flex h-10 w-10 items-center justify-center rounded-lg bg-white shadow-sm"
          >
            <Icon size={26} color={color} aria-hidden="true" />
          </span>
        ) : null
      )}
    </div>
  );
}
