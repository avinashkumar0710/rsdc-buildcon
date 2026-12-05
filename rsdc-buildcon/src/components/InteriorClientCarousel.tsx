"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

type InteriorClientPhoto = {
  label: string;
  client: string;
  images: string[];
  slideLabels?: string[];
  feedback: string;
};

export function InteriorClientCarousel({ photos }: { photos: InteriorClientPhoto[] }) {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
      {photos.map((photo) => (
        <InteriorClientPhotoCard key={photo.client} photo={photo} />
      ))}
    </div>
  );
}

function InteriorClientPhotoCard({ photo }: { photo: InteriorClientPhoto }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const imageCount = photo.images.length;
  const activeLabel = photo.slideLabels?.[activeIndex] ?? photo.label;
  const showImage = (index: number) => {
    setActiveIndex((index + imageCount) % imageCount);
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div
        className="relative aspect-[4/3] overflow-hidden bg-charcoal"
        role="region"
        aria-label={`${photo.client} interior image carousel`}
      >
        <Image
          src={photo.images[activeIndex]}
          alt={`${activeLabel} for ${photo.client}, image ${activeIndex + 1} of ${imageCount}`}
          fill
          unoptimized
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover"
        />
        <button
          type="button"
          aria-label={`Previous image for ${photo.client}`}
          onClick={() => showImage(activeIndex - 1)}
          className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-charcoal/70 p-2 text-white transition-colors hover:bg-charcoal"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          aria-label={`Next image for ${photo.client}`}
          onClick={() => showImage(activeIndex + 1)}
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-charcoal/70 p-2 text-white transition-colors hover:bg-charcoal"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
      <div className="flex items-center justify-center gap-2 py-3" aria-label={`${photo.client} image slides`}>
        {photo.images.map((image, index) => (
          <button
            key={image}
            type="button"
            aria-label={`Show image ${index + 1} for ${photo.client}`}
            aria-pressed={index === activeIndex}
            onClick={() => showImage(index)}
            className={`h-2.5 rounded-full transition-all ${
              index === activeIndex ? "w-5 bg-brass-dark" : "w-2.5 bg-ink-muted/40 hover:bg-ink-muted"
            }`}
          />
        ))}
      </div>
      <div className="flex items-center justify-between gap-3 px-4 pb-4">
        <span className="text-xs font-semibold text-brass-dark">{activeLabel}</span>
        <span className="text-sm font-bold text-ink">{photo.client}</span>
      </div>
      <div className="space-y-2 border-t border-line px-4 pb-4 pt-3">
        <p className="text-[10px] font-bold uppercase tracking-wider text-brass-dark">AI draft - confirm with owner</p>
        <p className="text-sm italic leading-relaxed text-ink-secondary">&ldquo;{photo.feedback}&rdquo;</p>
      </div>
    </div>
  );
}
