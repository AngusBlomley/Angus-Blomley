import {
  FaHome,
  FaInfo,
  FaGraduationCap,
  FaBriefcase,
  FaCode,
  FaEnvelope,
  FaFileDownload,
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

export const sectionsDataConstants: SectionConstant[] = [
  {
    id: "home",
    name: "Home",
    iconIdentifier: "FaHome",
    link: "/",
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
    subLinks: [
      { name: "Serval", link: "/work/serval" },
      { name: "Oxford Compass", link: "/work/oxfordCompass" },
      { name: "Vocabo", link: "/work/vocabo" },
      { name: "Open Fern Studio", link: "/work/openfern" },
    ],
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
export const earlierWorkLinksData = [
  { href: "/work/stringBox", text: "String Box" },
  { href: "/work/fmp", text: "Final Major Project" },
  { href: "/work/meetly", text: "Meetly" },
  { href: "/work/beFirst", text: "Be First" },
].map((link) => ({
  ...link,
  ariaLabel: `View project details about ${link.text}`,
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

export const ascii = `&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&$XxxXXXXX$$$&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&
&&&&&&&&&&&&&&&&&&&&&&&&&&&&&$+;::::::::::::::;;+XX&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&
&&&&&&&&&&&&&&&&&&&&&&&&&&&X;:::::::::::::::::::::::+X$&&&&&&&&&&&&&&&&&&&&&&&&&&&&
&&&&&&&&&&&&&&&&&&&&&&&&&+::::::::::::::::::::::::;:::::X&&&&&&&&&&&&&&&&&&&&&&&&&&
&&&&&&&&&&&&&&&&&&&&&&&x;:::::::::::::::::::::::::::;;:::+$&&&&&&&&&&&&&&&&&&&&&&&&
&&&&&&&&&&&&&&&&&&&&&X;::::::::::::::::::::::::::;:::;;;:::x&&&&&&&&&&&&&&&&&&&&&&&
&&&&&&&&&&&&&&&&&&&&+:::;:::::::::::::::::::::::::::::;::::::x&&&&&&&&&&&&&&&&&&&&&
&&&&&&&&&&&&&&&&&&$::;::::::::::::::::::::::::::::::::::::::::x&&&&&&&&&&&&&&&&&&&&
&&&&&&&&&&&&&&&&&&;:::::::::::::::::::::::::::::;::::::::::::::X&&&&&&&&&&&&&&&&&&&
&&&&&&&&&&&&&&&&&$:::::::::::::::;;;;;;;++++++++++;;;+;;:::::::x&&&&&&&&&&&&&&&&&&&
&&&&&&&&&&&&&&&&&X::::::::::;;;;;;;;+++++++xxxxxxxxxxxx++;:::::+&&&&&&&&&&&&&&&&&&&
&&&&&&&&&&&&&&&&&$::;:::::;++++++++++++xxxxxxxxxxXXXXXXXXxxx;::;&&&&&&&&&&&&&&&&&&&
&&&&&&&&&&&&&&&&&X::;:::;++++++++++x++xxxxxxxxxxxXXXXXXXXXXXx;::$&&&&&&&&&&&&&&&&&&
&&&&&&&&&&&&&&&&&x::::;+xxxxxxxxxx++x+xxxxxxxxxxxxXXXXXXXXXXx+::$&&&&&&&&&&&&&&&&&&
&&&&&&&&&&&&&&&&&X:;;++xxxxxxxxxx+++++xxxxxxxxxxxxXXXXXXXXXXX+::&&&&&&&&&&&&&&&&&&&
&&&&&&&&&&&&&&&&&$::;+xxXXXxxxxxxxxxxxxxxxxxxxxxxXXXXXXXXXXXX+:;&&&&&&&&&&&&&&&&&&&
&&&&&&&&&&&&&&&&&&;;;+xxXXXXXxx+xxxxxxxxxxxxxxxxXXXXXXXXxXXXx+:+&&&&&&&&&&&&&&&&&&&
&&&&&&&&&&&&&&&&&&+;;+xXXXXxx++;;;;;;;+++xxxxxxxx++;;;;+++xxxx:x&&&&&&&&&&&&&&&&&&&
&&&&&&&&&&&&&&&&&&x;++xXXXx+++;;;;::::;;;++xxx++++;;;+++xx++xx;x&&&&&&&&&&&&&&&&&&&
&&&&&&&&&&&&&&&&&&X;+;xXXXxxxx++++++;;;;;+xxxXxx++;;;+xxxxxxxx;X&&&&&&&&&&&&&&&&&&&
&&&&&&&&&&&&&&&&&X+;;;xXXXXXx+;;;::;;:::;xxxXXXx+::::::;:;+xXx;+X&&&&&&&&&&&&&&&&&&
&&&&&&&&&&&&&&&&$:xX+++XXXXx;::;;::;;::;;+xxxXXxx;;;::;+++xXXX+X+$&&&&&&&&&&&&&&&&&
&&&&&&&&&&&&&&&&&;xxXxxXXXXxx++++;;;;::;+xxxxXXXxx+++xxXXXXXXXxXx&&&&&&&&&&&&&&&&&&
&&&&&&&&&&&&&&&&&xx++XXXXXXxxxxx+++;;;++xXx+xXXXXXXxxXXXX$$XXXxXX&&&&&&&&&&&&&&&&&&
&&&&&&&&&&&&&&&&&x:::+XX$XXXxxxx+++++++xXx++xxxXXXXXXXX$$$$$XX++x$&&&&&&&&&&&&&&&&&
&&&&&&&&&&&&&&&&&+::;xXX$$XXxxxx++++;;+xxx+xxXxxxXXXXX$$$$$$XXx++$&&&&&&&&&&&&&&&&&
&&&&&&&&&&&&&&&&&X+;;;XX$$XXXxxx+++;;;;+xXxxxXXXxxXXX$$$$$$XXX++x$&&&&&&&&&&&&&&&&&
&&&&&&&&&&&&&&&&&$XXx;xXX$XXXxxxx++;;;;xx+x+++++xxxXXX$$$$$$Xxx$X$&&&&&&&&&&&&&&&&&
&&&&&&&&&&&&&&&&&&$XxxXXX$$XXxxxx++;;;;;:;+;;++;+XXXXX$$$$$$XxxX$&&&&&&&&&&&&&&&&&&
&&&&&&&&&&&&&&&&&&&&$xxxXXXXXXxxx+++;;;:::;;;+;;;+xXX$$$$$XXXxx$&&&&&&&&&&&&&&&&&&&
&&&&&&&&&&&&&&&&&&&&&&$xXXXXXXXxx+;;:::::;;;:::::::;+x$$$$XXx+$&&&&&&&&&&&&&&&&&&&&
&&&&&&&&&&&&&&&&&&&&&&&xxXXxxXXxx;:::;;;;;;;:;;;;;;;::+XXXXxxx&&&&&&&&&&&&&&&&&&&&&
&&&&&&&&&&&&&&&&&&&&&&&XxXXx+xxx;;;::;;:::::;;;;;;;:::;xXx+++x&&&&&&&&&&&&&&&&&&&&&
&&&&&&&&&&&&&&&&&&&&&&&$xXxx+xxx++;++x++++++++++++xXx;+Xx++x+$&&&&&&&&&&&&&&&&&&&&&
&&&&&&&&&&&&&&&&&&&&&&&&xxxxxxxxx+++xxxx+++++++xXXX$X+xx++x++&&&&&&&&&&&&&&&&&&&&&&
&&&&&&&&&&&&&&&&&&&&&&&&$+xxxxxxx+;+++++++++;+xxxxxXx+xxxx;;$&&&&&&&&&&&&&&&&&&&&&&
&&&&&&&&&&&&&&&&&&&&&&&&&X;++xx++;;;+++++++;;;xx+++++++xx;+&&&&&&&&&&&&&&&&&&&&&&&&
&&&&&&&&&&&&&&&&&&&&&&&&&$X+:;x++;;;;++;;;;;;+++;;+;;;;+:x&&&&&&&&&&&&&&&&&&&&&&&&&
&&&&&&&&&&&&&&&&&&&&&&&$+XXXx;:;;;:;;;;;;;;;;;;;;;;;:::;x&&&&&&&&&&&&&&&&&&&&&&&&&&
&&&&&&&&&&&&&&&&&&&&&&$;:XXXXx+;:::::::;;;;;;:::::::::xXX&&&&&&&&&&&&&&&&&&&&&&&&&&
&&&&&&&&&&&&&&&&&&&&&$;::xXXxxxx+;:::::::::::::::::;xX$XX$&&&&&&&&&&&&&&&&&&&&&&&&&
&&&&&&&&&&&&&&&&&&&&$x;::;xXxxxxxxx+++;:::::::;;+xxXXXXXx;&&&&&&&&&&&&&&&&&&&&&&&&&
&&&&&&&&&&&&&&&&&&&$xx++;:;++x+++++xxx+++++++xXXXXXXXXXXx:X&&&&&&&&&&&&&&&&&&&&&&&&
&&&&&&&&&&&&&&&&&&&xxx+++;;::;+++++xxxx++++xxXXXXXXXXXXXx:x&&&&&&&&&&&&&&&&&&&&&&&&
&&&&&&&&&&&&&&&&$x+xx+;;x++;::;;++++++xx++++xxxXXXXXXXXX+:+&&&&&&&&&&&&&&&&&&&&&&&&
&&&&&&&&&&&&$$X+;:;xx+;;+x+++::;+++++++xx++++xxXXxXXXXXX;:+&&&&&&&&&&&&&&&&&&&&&&&&
&&&&&&&&&$x;;;;;::;+++;;;+++++;;;+++++++xxxxxxxXXxXXXXX+:;++X&&&&&&&&&&&&&&&&&&&&&&
&&&&&$X+;:;;;;;+:::;++;;:;++++++++++++++xxxxxxXXXXXXXXx::+x+;+X&&&&&&&&&&&&&&&&&&&&
&$Xx++;;;;;;;;;+;:::;;;;;:;++++++++++++++++xxxxxXXXXXx::+xx+++++xX$&&&&&&&&&&&&&&&&
x++++;;;;;;;;;++++;:::;;;;;;+++++++++++++++++xxxXXXXx::+xxx++x+++++xX&&&&&&&&&&&&&&`;
