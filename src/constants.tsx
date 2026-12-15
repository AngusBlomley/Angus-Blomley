import {
  FaHome,
  FaInfo,
  FaGraduationCap,
  FaBriefcase,
  FaCode,
  FaEnvelope,
  FaFileDownload,
  FaGlobe,
} from "react-icons/fa";
import React from "react";

interface SectionSubLink {
  name: string;
  link: string;
}

export interface SectionConstant {
  id: string;
  name: string;
  iconIdentifier: string;
  link?: string;
  actionIdentifier?: "handleResumeClick";
  subLinks?: SectionSubLink[];
}

export const handleResumeClick = (): void => {
  window.open("/pdf/Angus-Blomley.pdf", "_blank");
};

// Every project page, in the order the work section steps through them.
// "featured" ones appear in the nav.
export const projects = [
  { slug: "oxfordCompass", title: "Oxford Compass", featured: true },
  { slug: "vocabo", title: "Vocabo", featured: true },
  { slug: "serval", title: "Serval", featured: true },
  { slug: "stringBox", title: "String Box", featured: false },
  { slug: "fmp", title: "Final Major Project", featured: false },
  { slug: "beFirst", title: "Be First", featured: false },
];

const featuredProjectLinks = projects
  .filter((p) => p.featured)
  .map((p) => ({ name: p.title, link: `/work/${p.slug}` }));

/**
 * "main" is the portfolio. "local" is web design for local businesses
 * (/websites and the trade pages), hidden since December 2026: the pages are
 * kept, but nothing links to them and next.config.js redirects them home.
 * To bring them back, remove that redirect and the exclusion in
 * next-sitemap.config.js, then link to /websites again.
 */
export type SiteArea = "main" | "local";

export function siteAreaFor(pathname: string | null): SiteArea {
  return pathname?.startsWith("/websites") ? "local" : "main";
}

export const menus: Record<SiteArea, SectionConstant[]> = {
  local: [
    { id: "websites", name: "Web design", iconIdentifier: "FaGlobe", link: "/websites" },
    { id: "examples", name: "Examples", iconIdentifier: "FaCode", link: "/websites#example" },
    { id: "how", name: "How it works", iconIdentifier: "FaInfo", link: "/websites#how-it-works" },
    { id: "contact", name: "Contact", iconIdentifier: "FaEnvelope", link: "#contact" },
  ],
  main: [
    { id: "experience", name: "Experience", iconIdentifier: "FaBriefcase", link: "/#experience" },
    { id: "work", name: "Projects", iconIdentifier: "FaCode", link: "/work/oxfordCompass", subLinks: featuredProjectLinks },
    { id: "about", name: "About", iconIdentifier: "FaInfo", link: "/aboutMe" },
    { id: "contact", name: "Contact", iconIdentifier: "FaEnvelope", link: "/#contact" },
  ],
};

// Mapping from icon identifiers to actual icon components
export const iconMap: { [key: string]: React.ReactNode } = {
  FaHome: <FaHome />,
  FaInfo: <FaInfo />,
  FaGraduationCap: <FaGraduationCap />,
  FaBriefcase: <FaBriefcase />,
  FaCode: <FaCode />,
  FaEnvelope: <FaEnvelope />,
  FaFileDownload: <FaFileDownload />,
  FaGlobe: <FaGlobe />,
};

// Older projects: kept as pages, linked from one line on the home page
export const earlierWorkLinksData = projects
  .filter((p) => !p.featured)
  .map((p) => ({
    href: `/work/${p.slug}`,
    text: p.title,
    ariaLabel: `View project details about ${p.title}`,
  }));

export const profileLinksData = [
  {
    href: "https://github.com/AngusBlomley",
    text: "GitHub",
    ariaLabel: "Visit my GitHub profile (opens in a new tab)",
    type: "external",
  },
  {
    href: "https://www.linkedin.com/in/angus-blomley-82b45a177/",
    text: "LinkedIn",
    ariaLabel: "Visit my LinkedIn profile (opens in a new tab)",
    type: "external",
  },
];

