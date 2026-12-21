"use client";

import { useState } from "react";
import Image from "next/image";

interface YouTubeThumbProps {
  videoId: string;
  alt: string;
  fallbackImage: string;
  className?: string;
}

export function YouTubeThumb({
  videoId,
  alt,
  fallbackImage,
  className = "",
}: YouTubeThumbProps) {
  const [failed, setFailed] = useState(false);

  const src = failed
    ? fallbackImage
    : `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;

  return (
    <Image
      src={src}
      alt={alt}
      fill
      unoptimized
      loading="lazy"
      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
      onError={() => {
        if (!failed) setFailed(true);
      }}
      className={`object-cover ${
        failed ? "" : "scale-[1.04]"
      } transition-transform duration-700 ease-shape group-hover:scale-[1.1] ${className}`}
    />
  );
}
