"use client";

import React, { JSX } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaGithub, FaLinkedin, FaPhoneAlt } from "react-icons/fa";
import { PHONE, PHONE_LINK } from "@/lib/business";
import { trades } from "@/lib/trades";
import { siteAreaFor } from "@/constants";

const linkClass = "hover:underline underline-offset-4";
const rowClass = "flex flex-wrap items-center gap-x-6 gap-y-2";

function Phone(): JSX.Element {
  return (
    <a href={PHONE_LINK} className="inline-flex items-center gap-2 hover:opacity-70">
      <FaPhoneAlt aria-hidden="true" className="text-xs opacity-60" />
      {PHONE}
    </a>
  );
}

/** For local business owners: how to reach me, and the pages for each trade. */
function LocalFooter(): JSX.Element {
  return (
    <>
      <p className={rowClass}>
        <Phone />
        <Link href="#contact" className={linkClass}>
          Send a message
        </Link>
      </p>
      <p className="flex flex-wrap md:justify-end gap-x-3 gap-y-1 opacity-80">
        <Link href="/websites" className={linkClass}>
          Web design in Bangor, Co. Down
        </Link>
        <span className="inline-flex gap-x-3">
          <span aria-hidden="true">·</span>
          <Link href="/websites#trades" className={linkClass}>
            All {trades.length} trades
          </Link>
        </span>
      </p>
    </>
  );
}

/** For companies hiring a developer: profiles and a way to get in touch. */
function ContractFooter(): JSX.Element {
  return (
    <>
    <p className={rowClass}>
      <Link href="/contract#contact" className={linkClass}>
        Send a message
      </Link>
    </p>
    <p className={rowClass}>
      <a
        href="https://github.com/AngusBlomley"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 hover:opacity-70"
      >
        <FaGithub aria-hidden="true" />
        GitHub
      </a>
      <a
        href="https://www.linkedin.com/in/angus-blomley-82b45a177/"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 hover:opacity-70"
      >
        <FaLinkedin aria-hidden="true" />
        LinkedIn
      </a>
    </p>
    </>
  );
}

/** The home page points to both halves and nothing else. */
function HomeFooter(): JSX.Element {
  return (
    <>
    <p className={rowClass}>
      <Phone />
    </p>
    <p className={rowClass}>
      <Link href="/websites" className={linkClass}>
        Web design for local businesses
      </Link>
      <Link href="/contract" className={linkClass}>
        Contract work
      </Link>
    </p>
    </>
  );
}

function Footer(): JSX.Element {
  const area = siteAreaFor(usePathname());

  return (
    <footer className="bg-theme-bg-light dark:bg-theme-bg-dark text-theme-text-light dark:text-theme-text-dark w-full border-t border-black/[0.07] dark:border-white/10 text-sm py-8">
      <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
      {area === "local" && <LocalFooter />}
      {area === "contract" && <ContractFooter />}
      {area === "home" && <HomeFooter />}
        </div>
      <p id="license" className="text-xs opacity-60">
        &copy; {new Date().getFullYear()} Angus Blomley · Bangor, Co. Down
        {area === "local" && (
          <>
            {" · "}
            <Link href="/contract" className={linkClass}>
              Hiring a developer?
            </Link>
          </>
        )}
        {area === "contract" && (
          <>
            {" · "}
            <Link href="/websites" className={linkClass}>
              Websites for local businesses
            </Link>
          </>
        )}
      </p>
      </div>
    </footer>
  );
}

export default Footer;
