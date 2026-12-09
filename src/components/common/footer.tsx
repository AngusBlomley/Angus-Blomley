import React, { JSX } from "react";
import Link from "next/link";

function Footer(): JSX.Element {
  return (
    <footer className="bg-theme-bg-light dark:bg-theme-bg-dark text-theme-text-light dark:text-theme-text-dark text-center py-5 w-full">
      <p className="text-xs mb-2">
        <Link href="/websites" className="underline hover:opacity-70">
          Web design and SEO for local businesses in Bangor
        </Link>
      </p>
      <p id="license" className="text-xs">
        &copy; {new Date().getFullYear()} Angus Blomley
      </p>
    </footer>
  );
}

export default Footer;
