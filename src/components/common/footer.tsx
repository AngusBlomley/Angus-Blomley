import React, { JSX } from "react";
import Link from "next/link";
import { FaEnvelope, FaPhoneAlt } from "react-icons/fa";
import { AREAS, PHONE, PHONE_LINK } from "@/lib/business";
import { trades } from "@/lib/trades";

const linkClass = "underline underline-offset-4 hover:opacity-70";

function Footer(): JSX.Element {
  return (
    <footer className="bg-theme-bg-light dark:bg-theme-bg-dark text-theme-text-light dark:text-theme-text-dark w-full border-t border-gray-200 dark:border-white/10">
      <div className="container mx-auto px-4 sm:px-6 max-w-5xl py-10 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
        <div>
          <p className="font-semibold mb-3">Get in touch</p>
          <p className="mb-2">
            <a href={PHONE_LINK} className="inline-flex items-center gap-2 hover:opacity-70">
              <FaPhoneAlt aria-hidden="true" className="text-xs opacity-60" />
              {PHONE}
            </a>
          </p>
          <p>
            <Link href="/#contact" className="inline-flex items-center gap-2 hover:opacity-70">
              <FaEnvelope aria-hidden="true" className="text-xs opacity-60" />
              Send me a message
            </Link>
          </p>
        </div>

        <div>
          <p className="font-semibold mb-3">Websites for local businesses</p>
          <ul className="space-y-2">
            <li>
              <Link href="/websites" className={linkClass}>
                Web design and SEO in Bangor
              </Link>
            </li>
            {trades.map((trade) => (
              <li key={trade.slug}>
                <Link href={`/websites/${trade.slug}`} className={linkClass}>
                  Websites for {trade.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-semibold mb-3">Where I work</p>
          <p className="opacity-70">
            Based in Bangor, Northern Ireland. Working with businesses in{" "}
            {AREAS.slice(0, -1).join(", ")} and {AREAS[AREAS.length - 1]}, and
            on contract work remotely.
          </p>
        </div>
      </div>
      <p id="license" className="text-xs text-center pb-6 opacity-70">
        &copy; {new Date().getFullYear()} Angus Blomley
      </p>
    </footer>
  );
}

export default Footer;
