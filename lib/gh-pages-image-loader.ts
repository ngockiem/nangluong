import type { ImageLoaderProps } from "next/image";

export default function ghPagesImageLoader({
  src,
  width,
  quality,
}: ImageLoaderProps): string {
  if (
    src.startsWith("http://") ||
    src.startsWith("https://") ||
    src.startsWith("data:")
  ) {
    return src;
  }

  const normalizedSrc = src.startsWith("/") ? src : `/${src}`;
  const separator = normalizedSrc.includes("?") ? "&" : "?";
  const q = quality ?? 75;

  return `${normalizedSrc}${separator}w=${width}&q=${q}`;
}
