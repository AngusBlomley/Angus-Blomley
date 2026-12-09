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
// "featured" ones appear in the nav and the home page hero.
export const projects = [
  { slug: "serval", title: "Serval", featured: true },
  { slug: "oxfordCompass", title: "Oxford Compass", featured: true },
  { slug: "vocabo", title: "Vocabo", featured: true },
  { slug: "stringBox", title: "String Box", featured: false },
  { slug: "fmp", title: "Final Major Project", featured: false },
  { slug: "beFirst", title: "Be First", featured: false },
];

const featuredProjectLinks = projects
  .filter((p) => p.featured)
  .map((p) => ({ name: p.title, link: `/work/${p.slug}` }));

/**
 * The site has two halves, and each has its own menu and footer:
 * "local" is web design for local businesses (/websites and the trade pages),
 * "contract" is contract development (/contract, /work and /aboutMe).
 * The home page sits above both and only points to them.
 */
export type SiteArea = "home" | "local" | "contract";

export function siteAreaFor(pathname: string | null): SiteArea {
  if (!pathname || pathname === "/") return "home";
  return pathname.startsWith("/websites") ? "local" : "contract";
}

export const menus: Record<SiteArea, SectionConstant[]> = {
  home: [
    { id: "websites", name: "Web design", iconIdentifier: "FaGlobe", link: "/websites" },
    { id: "contract", name: "Contract work", iconIdentifier: "FaBriefcase", link: "/contract" },
    { id: "contact", name: "Contact", iconIdentifier: "FaEnvelope", link: "#contact" },
  ],
  local: [
    { id: "websites", name: "Web design", iconIdentifier: "FaGlobe", link: "/websites" },
    { id: "examples", name: "Examples", iconIdentifier: "FaCode", link: "/websites#example" },
    { id: "how", name: "How it works", iconIdentifier: "FaInfo", link: "/websites#how-it-works" },
    { id: "contact", name: "Contact", iconIdentifier: "FaEnvelope", link: "#contact" },
  ],
  contract: [
    { id: "contract", name: "Contract work", iconIdentifier: "FaHome", link: "/contract" },
    { id: "experience", name: "Experience", iconIdentifier: "FaBriefcase", link: "/contract#experience" },
    { id: "work", name: "Projects", iconIdentifier: "FaCode", link: "/work/serval", subLinks: featuredProjectLinks },
    { id: "about", name: "About", iconIdentifier: "FaInfo", link: "/aboutMe" },
    { id: "contact", name: "Contact", iconIdentifier: "FaEnvelope", link: "/contract#contact" },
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

// Featured projects, linked from the top of the contract work page
export const workLinksData = projects
  .filter((p) => p.featured)
  .map((p) => ({
    href: `/work/${p.slug}`,
    text: p.title,
    ariaLabel: `View project details about ${p.title}`,
  }));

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

