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
 * Loads true 16:9 YouTube thumbnails (maxresdefault → mqdefault → local fallback)
 * without forced upscaling or black letterbox cropping so baked-in edge text stays legible.
 */
export function YouTubeThumb({
  videoId,
  alt,
  fallbackImage,
  className = "",
}: YouTubeThumbProps) {
  const [stage, setStage] = useState<0 | 1 | 2>(0);

  const src =
    stage === 0
      ? `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`
      : stage === 1
      ? `https://i.ytimg.com/vi/${videoId}/mqdefault.jpg`
      : fallbackImage;

  return (
    <Image
      src={src}
      alt={alt}
      fill
      unoptimized
      loading="lazy"
      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
      onError={() => {
        setStage((prev) => (prev < 2 ? ((prev + 1) as 1 | 2) : 2));
      }}
      className={`object-cover object-center transition-transform duration-500 ease-shape group-hover:scale-[1.03] ${className}`}
    />
  );
}
