"use client";

import Image from "next/image";
import { useState } from "react";
import type { Promotion } from "@/content/promotions";
import { SiteImage } from "./site-image";

export function PromotionGallery({
  images,
  eager,
}: {
  images: Promotion["images"];
  eager: boolean;
}) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selectedImage = images[selectedIndex];

  return (
    <div className="promotion-gallery">
      <SiteImage
        photo={selectedImage}
        label={selectedImage.label}
        ratio="portrait"
        contain
        eager={eager}
        sizes="(max-width: 700px) 92vw, 40vw"
      />
      <div className="promotion-gallery-thumbnails" role="group" aria-label="Foto del prodotto">
        {images.map((photo, index) => (
          <button
            key={photo.src}
            className="promotion-gallery-thumbnail"
            type="button"
            aria-label={photo.label}
            aria-pressed={index === selectedIndex}
            onClick={() => setSelectedIndex(index)}
          >
            <Image src={photo.src} alt="" width={48} height={60} />
          </button>
        ))}
      </div>
    </div>
  );
}
