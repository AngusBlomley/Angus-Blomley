import { Reveal } from "@/components/common/Reveal";
import Image from "next/image";

export function EducationSection() {
  return (
    <section id="education" className="overflow-x-hidden text-neutral-800">
      <div className="py-16 max-md:py-10 bg-neutral-300">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <div className="grid grid-cols-2 max-md:grid-cols-1 gap-y-16 gap-x-20 max-xl:gap-x-12 max-md:gap-y-12 items-center">
            <Reveal
              className="rounded-lg flex flex-col justify-center min-h-[240px] items-end max-md:items-start"
            >
              <div className="w-full max-w-xl">
                <h3 className="text-2xl font-semibold mb-4">
                  Ravensbourne University London
                </h3>
                <p className="degree mb-6">
                  BSc (Hons) Broadcast Engineering - 2:1 <br />
                  September 2021 - April 2024
                </p>
                <div className="education-level mt-4">
                  <h4 className="text-xl mb-4 font-semibold">
                    Key Courses and Projects
                  </h4>
                  <ul className="course-list list-disc pl-5 mb-6 space-y-2">
                    <li>Software Development & Programming</li>
                    <li>Python & Data Structures</li>
                    <li>Low-Level Programming (Arduino)</li>
                    <li>Computer Architecture & Operating Systems</li>
                    <li>Algorithms & Computational Theory</li>
                    <li>Final Major Project</li>
                  </ul>
                  <p className="font-semibold mt-4 mb-6">
                    Total Degree Credits: 360
                  </p>
                  <div className="mt-8">
                    <Image
                      width={300}
                      height={150}
                      id="ravensbourne-light"
                      src="/images/index/ravensbourne-black.png"
                      alt="Ravensbourne University (Light Mode Logo)"
                      className="block"
                    />
                    <Image
                      width={300}
                      height={150}
                      id="ravensbourne-dark"
                      src="/images/index/ravensbourne-white.png"
                      alt="Ravensbourne University (Dark Mode Logo)"
                      className="hidden"
                    />
                  </div>
                </div>
              </div>
            </Reveal>
            <Reveal
              className="relative flex items-center justify-center min-h-[240px] max-md:justify-start"
            >
              <Image
                id="graduation"
                alt="graduation"
                src="/images/index/graduation.svg"
                width={360}
                height={360}
                className="max-w-full h-auto"
              />
            </Reveal>
          </div>
        </div>
      </div>
      <div className="w-full bg-neutral-200 py-16 max-md:py-10">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <div className="grid grid-cols-2 max-md:grid-cols-1 gap-y-16 gap-x-20 max-xl:gap-x-12 max-md:gap-y-12 items-center">
            <Reveal
              className="rounded-lg flex flex-col justify-center min-h-[240px]"
            >
              <div className="w-full max-w-xl">
                <h3 className="text-2xl font-semibold mb-4">
                  Belfast Metropolitan
                </h3>
                <p className="diploma mb-6">
                  IT Extended Diploma Level 3<br />
                  September 2015 - June 2018
                </p>
                <div className="education-level mt-4">
                  <h4 className="text-xl mb-4 font-semibold">Key Courses</h4>
                  <ul className="course-list list-disc pl-5 mb-6 space-y-2">
                    <li>Communication and Employability Skills</li>
                    <li>Information Systems</li>
                    <li>Software Design and Development</li>
                    <li>Website Production</li>
                    <li>Computer Systems</li>
                  </ul>
                  <div className="mt-8">
                    <Image
                      width={150}
                      height={150}
                      id="belfastmet"
                      src="/images/index/belfastmet.png"
                      alt="Belfast Metropolitan"
                    />
                  </div>
                </div>
              </div>
            </Reveal>
            <Reveal
              className="relative flex items-center justify-end min-h-[240px]"
            >
              <Image
                id="computer"
                alt="Computer"
                src="/images/index/computer.svg"
                width={360}
                height={360}
                className="max-w-full h-auto -rotate-45"
              />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
