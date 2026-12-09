import type { ReactNode } from "react";
import type { IconType } from "react-icons";
import { Reveal } from "@/components/common/Reveal";

/** The building blocks shared by the /websites page and the pages for each trade. */

export interface Item {
  icon: IconType;
  title: string;
  text: string;
}

export const eyebrow = "font-ibmPlexMono text-sm tracking-wide uppercase opacity-60";
export const primaryButton =
  "inline-flex items-center justify-center px-5 py-3 rounded-md text-sm font-medium bg-theme-text-light text-theme-bg-light dark:bg-theme-text-dark dark:text-theme-bg-dark hover:opacity-85 transition-opacity";
export const secondaryButton =
  "inline-flex items-center justify-center px-5 py-3 rounded-md text-sm font-medium border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-white/10 transition-colors";

export function IconBadge({ icon: Icon }: { icon: IconType }) {
  return (
    <span
      aria-hidden="true"
      className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-lg bg-black/5 dark:bg-white/10 text-lg"
    >
      <Icon />
    </span>
  );
}

export function ItemList({ items, columns }: { items: Item[]; columns: string }) {
  return (
    <ul className={`grid grid-cols-1 ${columns} gap-x-8 gap-y-7`}>
      {items.map(({ icon, title, text }) => (
        <li key={title} className="flex items-start gap-4">
          <IconBadge icon={icon} />
          <div>
            <h3 className="font-semibold">{title}</h3>
            <p className="mt-1 text-sm sm:text-base opacity-70">{text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** One band of the page: a small label and heading on the left edge, content below. */
export function Section({
  id,
  name,
  title,
  intro,
  children,
}: {
  id?: string;
  name: string;
  title: string;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-20 py-14 sm:py-20 border-t border-gray-200 dark:border-white/10"
    >
      <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
        <Reveal className="max-w-2xl mb-10">
          <p className={`${eyebrow} mb-2`}>{name}</p>
          <h2 className="text-2xl sm:text-3xl font-semibold font-ibmPlexMono">
            {title}
          </h2>
          {intro && <p className="mt-3 text-base sm:text-lg opacity-70">{intro}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
