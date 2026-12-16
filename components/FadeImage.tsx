'use client';

import Image, { type ImageProps } from 'next/image';
import { useEffect, useRef, useState } from 'react';

interface FadeImageProps extends Omit<ImageProps, 'referrerPolicy'> {
  className?: string;
}

export function FadeImage({
  className = '',
  priority,
  onLoad,
  alt,
  ...props
}: FadeImageProps) {
  const [loaded, setLoaded] = useState(Boolean(priority));
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [props.src]);

  return (
    <Image
      ref={imgRef}
      alt={alt}
      priority={priority}
      referrerPolicy="no-referrer"
      onLoad={(e) => {
        setLoaded(true);
        if (onLoad) onLoad(e);
      }}
      className={`transition-opacity duration-500 ease-out ${
        loaded ? 'opacity-100' : 'opacity-0'
      } ${className}`}
      {...props}
    />
  );
}
