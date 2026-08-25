"use client";

import { useState } from "react";
import ImagePlaceholder from "./ImagePlaceholder";

export default function ProductImage({
  src,
  alt,
  className = "",
  fit = "cover",
  zoomOnHover = false,
}: {
  src: string;
  alt: string;
  className?: string;
  fit?: "cover" | "contain";
  zoomOnHover?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return <ImagePlaceholder label={alt} className={className} />;
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      style={{ width: "100%", height: "100%", objectFit: fit, display: "block" }}
      className={`${zoomOnHover ? "transition-transform duration-300 ease-out group-hover:scale-105" : ""} ${className}`}
    />
  );
}
