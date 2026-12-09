import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/common/Reveal";

const education = [
  {
    school: "Ravensbourne University London",
    award: "BEng (Hons) Broadcast Engineering · 2:1",
    dates: "Sep 2021 - Apr 2024",
    logo: { src: "/images/index/ravensbourne-black.png", width: 4725, height: 1170 },
    courses: [
      { name: "Software Development & Programming" },
      { name: "Python & Data Structures" },
      { name: "Low-Level Programming (Arduino)" },
      { name: "Computer Architecture & Operating Systems" },
      { name: "Algorithms & Computational Theory" },
      { name: "Final Major Project", href: "/work/fmp" },
    ],
  },
  {
    school: "Belfast Metropolitan College",
    award: "IT Extended Diploma, Level 3",
    dates: "Sep 2015 - Jun 2018",
    logo: { src: "/images/index/belfastmet.png", width: 600, height: 400 },
    courses: [
      { name: "Software Design and Development" },
      { name: "Website Production" },
      { name: "Information Systems" },
      { name: "Computer Systems" },
      { name: "Communication and Employability Skills" },
    ],
  },
];

const chip =
  "rounded-full border border-black/10 dark:border-white/15 px-3 py-1 text-sm opacity-80";

export function EducationSection() {
  return (
    <section id="education" className="py-16 max-md:py-10">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
        <h2 className="text-2xl font-semibold mb-10 font-ibmPlexMono">
          Education
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {education.map((item, i) => (
            <Reveal
              key={item.school}
              delay={i * 80}
              className="h-full rounded-xl bg-black/[0.03] dark:bg-white/5 p-6 sm:p-8"
            >
              <div className="flex items-center justify-between gap-4 mb-6">
                {/* The logos are dark artwork, so they sit on a white plate in both themes. */}
                <span className="flex h-14 w-36 items-center justify-center rounded-lg bg-white px-3 py-2 shadow-sm">
                  <Image
                    src={item.logo.src}
                    alt=""
                    width={item.logo.width}
                    height={item.logo.height}
                    sizes="144px"
                    className="max-h-full w-auto object-contain"
                  />
                </span>
                <span className="font-ibmPlexMono text-sm opacity-70 text-right">
                  {item.dates}
                </span>
              </div>
              <h3 className="text-xl font-semibold mb-1">{item.school}</h3>
              <p className="opacity-70 mb-5">{item.award}</p>
              <ul className="flex flex-wrap gap-2 list-none">
                {item.courses.map((course) => (
                  <li key={course.name}>
                    {course.href ? (
                      <Link
                        href={course.href}
                        className={`${chip} inline-block underline underline-offset-4 hover:opacity-100`}
                      >
                        {course.name}
                      </Link>
                    ) : (
                      <span className={`${chip} inline-block`}>{course.name}</span>
                    )}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
