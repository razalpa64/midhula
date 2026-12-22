"use client";

import { useState } from "react";
import Image from "next/image";

interface YouTubeThumbProps {
  videoId: string;
  alt: string;
  fallbackImage: string;
  className?: string;
}

/**
 * Loads guaranteed-available YouTube thumbnails starting at sddefault (640x480,
 * whose 640x360 inner frame matches aspect-video with zero edge cropping),
 * cascading cleanly through hqdefault -> mqdefault -> local fallback.
 * Also guards against YouTube's infamous 120x90 grey placeholder via onLoad.
 */
export function YouTubeThumb({
  videoId,
  alt,
  fallbackImage,
  className = "",
}: YouTubeThumbProps) {
  const [stage, setStage] = useState<0 | 1 | 2 | 3>(0);

  const candidates = [
    `https://i.ytimg.com/vi/${videoId}/sddefault.jpg`,
    `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
    `https://i.ytimg.com/vi/${videoId}/mqdefault.jpg`,
    fallbackImage,
  ] as const;

  const advance = () => {
    setStage((prev) => (prev < 3 ? ((prev + 1) as 1 | 2 | 3) : 3));
  };

  return (
    <Image
      src={candidates[stage]}
      alt={alt}
      fill
      unoptimized
      loading="lazy"
      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
      onError={advance}
      onLoad={(e) => {
        if (stage < 3 && e.currentTarget.naturalWidth <= 120) {
          advance();
        }
      }}
      className={`object-cover object-center transition-transform duration-500 ease-shape group-hover:scale-[1.03] ${className}`}
    />
  );
}
