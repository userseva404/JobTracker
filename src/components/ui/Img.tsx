"use client";

import Image, { ImageProps } from "next/image";
import { useState } from "react";

interface Props extends ImageProps {
  fallbackImage?: string;
}

export function Img({
  src = "",
  alt = "",
  fallbackImage = "",
  ...props
}: Props) {
  const defaultFallback =
    process.env.NEXT_PUBLIC_APPLICATION_FALLBACK_IMAGE || "globe.svg";
  const storagePath = process.env.NEXT_PUBLIC_SUPABASE_IMAGE_STORAGE || "";

  const [source, setSource] = useState(storagePath + src);

  return (
    <Image
      src={source}
      alt={alt}
      {...props}
      onError={(e) => {
        e.preventDefault();
        setSource(fallbackImage || defaultFallback);
      }}
    />
  );
}
