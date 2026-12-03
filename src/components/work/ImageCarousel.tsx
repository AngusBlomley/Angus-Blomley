"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

/** Cross-fades through a set of images, one every few seconds. */
export function ImageCarousel({ images, alt }: { images: string[]; alt: string }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setCurrent((i) => (i + 1) % images.length), 5000);
    return () => clearInterval(id);
  }, [images.length]);

  return (
    <div className="relative w-full aspect-video">
      {images.map((src, i) => (
        <Image
          key={src}
          src={src}
          alt={i === current ? alt : ""}
          fill
          priority={i === 0}
          className={`object-contain rounded-lg transition-opacity duration-700 ${
            i === current ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
    </div>
  );
}
