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
  "inline-flex items-center justify-center whitespace-nowrap px-5 py-3 rounded-md text-sm font-medium bg-green-600 text-white hover:bg-green-700 transition-colors";
// Every button is the same green. The two names are kept so the pages can tell a main action from a lesser one if that changes.
export const secondaryButton = primaryButton;

export function IconBadge({ icon: Icon }: { icon: IconType }) {
  return (
    <span
      aria-hidden="true"
      className="flex-shrink-0 w-5 pt-1 opacity-50"
    >
      <Icon />
    </span>
  );
}

export function ItemList({ items, columns }: { items: Item[]; columns: string }) {
  return (
    <ul className={`grid grid-cols-1 ${columns} gap-x-10 gap-y-10`}>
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
      className="scroll-mt-20 py-20 sm:py-28 border-t border-black/[0.07] dark:border-white/10"
    >
      <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
        <Reveal className="max-w-2xl mb-12">
          <p className={`${eyebrow} mb-2`}>{name}</p>
          <h2 className="text-2xl sm:text-3xl font-medium font-ibmPlexMono">
            {title}
          </h2>
          {intro && <p className="mt-3 text-base sm:text-lg opacity-70">{intro}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
