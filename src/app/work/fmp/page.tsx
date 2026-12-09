/* eslint-disable react/no-unescaped-entities */
import type { Metadata } from "next";
import {
  ProjectPage,
  ProjectSection,
  TechIcons,
} from "@/components/work/ProjectPage";
import { TrackerFlow } from "@/components/work/TrackerFlow";
import { ImageCarousel } from "@/components/work/ImageCarousel";

export const metadata: Metadata = {
  title: { absolute: "Celestial object tracker: Raspberry Pi and Arduino university project" },
  description:
    "My final university project: an affordable device that tracks celestial objects in real time using stepper motors, an Arduino, a Raspberry Pi and a camera.",
  alternates: { canonical: "https://www.angusblomley.com/work/fmp" },
  openGraph: {
    title: "Celestial object tracker: Raspberry Pi and Arduino university project",
    description:
      "My final university project: an affordable device that tracks celestial objects in real time using stepper motors, an Arduino, a Raspberry Pi and a camera.",
    url: "https://www.angusblomley.com/work/fmp",
  },
};

export default function FMP() {
  return (
    <ProjectPage
      title="Celestial Object Tracker"
      subtitle="University Final Major Project"
      links={[
        { href: "/pdf/Angus_Blomley_Final_Major_Project_Report.pdf", label: "Project Report", kind: "pdf" },
        { href: "https://github.com/AngusBlomley/Celestial-Object-Tracker", label: "GitHub", kind: "github" },
      ]}
      media={
        <ImageCarousel
          images={Array.from({ length: 10 }, (_, i) => `/images/fmp/img${i + 1}.jpg`)}
          alt="Final Major Project photo"
        />
      }
    >
          <ProjectSection title="Project Overview">
            <p>
              My final major university project: an affordable and scalable
              electronic device designed to track celestial objects in
              real-time. It combines stepper motors for precise movement, an
              Arduino for low-level hardware control, a Raspberry Pi for
              processing and calculations, and a camera for capturing real-time
              celestial observations.
            </p>
          </ProjectSection>

          <ProjectSection title="Simplified Data Flow">
            <div className="max-w-3xl mx-auto my-10">
              <TrackerFlow />
            </div>
          </ProjectSection>

          <ProjectSection title="Technical Overview">
            <p className="mb-4">
              This complex project involved integrating hardware (Raspberry Pi,
              Arduino, sensors, motors) with software (Python) to perform
              real-time calculations and control physical movements based on
              astronomical data. It included 3D design and printing for the
              physical structure.
            </p>

            <h3 className="text-xl font-semibold mb-2">Architecture & Stack</h3>
            <ul className="list-disc list-inside space-y-1 mb-4">
              <li>
                <strong>Control Processing:</strong> Raspberry Pi
              </li>
              <li>
                <strong>Hardware Control:</strong> Arduino
              </li>
              <li>
                <strong>Software:</strong> Python (with libraries like Skyfield,
                OpenCV, NumPy, Pillow)
              </li>
              <li>
                <strong>Sensors:</strong> MPU6050 (IMU), GT-U7 (GPS)
              </li>
              <li>
                <strong>Actuators:</strong> Stepper Motors
              </li>
              <li>
                <strong>API Integration:</strong> Skyfield API (for celestial
                coordinates)
              </li>
              <li>
                <strong>UI:</strong> Tkinter GUI
              </li>
              <li>
                <strong>3D Design:</strong> Autodesk Fusion 360
              </li>
            </ul>

            <h3 className="text-xl font-semibold mb-2">Core Functionality</h3>
            <ul className="list-disc list-inside space-y-1">
              <li>
                Accurate celestial object tracking using GPS, IMU, and time
                data.
              </li>
              <li>Real-time coordinate calculation using Skyfield API.</li>
              <li>
                Automated, precise control of stepper motors based on calculated
                coordinates.
              </li>
              <li>
                Interactive Tkinter GUI for selecting targets and monitoring
                status.
              </li>
              <li>Real-time image processing potential with OpenCV.</li>
            </ul>

            <div className="mt-6">
              <h3 className="text-xl font-semibold mb-2">Technologies Used</h3>
              <TechIcons
                  icons={[
                    { src: "/images/icons/python.webp", alt: "Python" },
                    { src: "/images/icons/raspberrypi.webp", alt: "Raspberry Pi" },
                    { src: "/images/icons/arduino.webp", alt: "Arduino" },
                    { src: "/images/icons/fusion360.png", alt: "Fusion 360" },
                  ]}
                />
            </div>
          </ProjectSection>

          <ProjectSection title="Development Insights">
            <h3 className="text-xl font-semibold mb-2">
              Software & Libraries Used
            </h3>
            <pre className="p-4 mb-4 rounded-md bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-100 text-xs overflow-x-auto">
              <code>
                {`# Key Python Dependencies
certifi==2024.2.2
future==1.0.0
iso8601==2.1.0
jplephem==2.21
numpy==1.26.4
opencv-python==4.9.0.80
pillow==10.3.0
PyYAML==6.0.1
serial==0.0.97
sgp4==2.23
skyfield==1.48`}
              </code>
            </pre>
            <h3 className="text-xl font-semibold mb-2">
              Hardware Integration & 3D Design
            </h3>
            <p className="mb-4">
              The project involved significant hardware integration, interfacing
              sensors (IMU, GPS) and motors with the Arduino and Raspberry Pi. A
              custom 3D-printed frame, designed iteratively in Fusion 360,
              provided the necessary stability and mounting for the components.
            </p>
            <h3 className="text-xl font-semibold mb-2">
              Learning & Future Plans
            </h3>
            <p>
              This project was a major learning experience in hardware-software
              co-design, real-time systems, and applied mathematics/astronomy.
              Future plans include refactoring the control logic into C++ for
              improved performance and enhancing the user interface.
            </p>
          </ProjectSection>
    </ProjectPage>
  );
}
