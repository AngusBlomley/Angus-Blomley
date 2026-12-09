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
  { slug: "meetly", title: "Meetly", featured: false },
  { slug: "beFirst", title: "Be First", featured: false },
];

export const sectionsDataConstants: SectionConstant[] = [
  {
    id: "home",
    name: "Home",
    iconIdentifier: "FaHome",
    link: "/",
  },
  {
    id: "websites",
    name: "Websites",
    iconIdentifier: "FaGlobe",
    link: "/websites",
  },
  {
    id: "about",
    name: "About",
    iconIdentifier: "FaInfo",
    link: "/aboutMe",
  },
  {
    id: "experience",
    name: "Experience",
    iconIdentifier: "FaBriefcase",
    link: "/#experience",
  },
  {
    id: "education",
    name: "Education",
    iconIdentifier: "FaGraduationCap",
    link: "/#education",
  },
  {
    id: "work",
    name: "Work",
    iconIdentifier: "FaBriefcase",
    link: "/work/serval",
    subLinks: projects
      .filter((p) => p.featured)
      .map((p) => ({ name: p.title, link: `/work/${p.slug}` })),
  },
  {
    id: "contact",
    name: "Contact",
    iconIdentifier: "FaEnvelope",
    link: "/#contact",
  },
];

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

// Derive workLinksData from sectionsDataConstants to maintain single source of truth
export const workLinksData =
  sectionsDataConstants
    .find((s) => s.id === "work")
    ?.subLinks?.map((link) => ({
      href: link.link,
      text: link.name,
      ariaLabel: `View project details about ${link.name}`,
    })) || [];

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

