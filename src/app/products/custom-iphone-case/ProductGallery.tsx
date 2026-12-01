"use client";

import { cn } from "@/lib/utils";
import Image from "next/image";
import { useState } from "react";

const galleryImages = [
  {
    src: "/products/custom-iphone-case-1.jpg",
    alt: "Custom iPhone case printed with a photo of a golden retriever on a warm orange background",
    label: "Dog photo case",
  },
  {
    src: "/products/custom-iphone-case-2.jpg",
    alt: "Custom iPhone case printed with a family portrait on a soft green background",
    label: "Family photo case",
  },
  {
    src: "/products/custom-iphone-case-3.jpg",
    alt: "Custom iPhone case printed with a photo of a woman and a horse on a pink background",
    label: "Horse photo case",
  },
];

const ProductGallery = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeImage = galleryImages[activeIndex];

  return (
    <div>
      <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
        <Image
          key={activeImage.src}
          src={activeImage.src}
          alt={activeImage.alt}
          width={1200}
          height={1200}
          priority
          sizes="(min-width: 1024px) 560px, 100vw"
          className="h-auto w-full"
        />
      </div>

      <div className="mt-4 grid grid-cols-3 gap-3">
        {galleryImages.map((image, index) => (
          <button
            key={image.src}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`View ${image.label}`}
            aria-pressed={index === activeIndex}
            className={cn(
              "overflow-hidden rounded-2xl border-2 bg-white transition focus:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2",
              index === activeIndex
                ? "border-green-600"
                : "border-transparent hover:border-gray-300",
            )}
          >
            <Image
              src={image.src}
              alt=""
              width={400}
              height={400}
              className="h-auto w-full"
            />
          </button>
        ))}
      </div>

      <p className="mt-3 text-center text-xs text-zinc-500">
        Sample designs. Your case will be printed with your own photo.
      </p>
    </div>
  );
};

export default ProductGallery;
