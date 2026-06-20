"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

import { cn } from "@/lib/utils";

type PremiumImageProps = ImageProps & {
  wrapperClassName?: string;
};

export function PremiumImage({
  className,
  wrapperClassName,
  onLoad,
  alt,
  ...props
}: PremiumImageProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={cn("relative overflow-hidden bg-border/30", wrapperClassName)}>
      <div
        aria-hidden
        className={cn(
          "absolute inset-0 bg-linear-to-br from-border/40 via-background/80 to-border/30 transition-opacity duration-700",
          loaded ? "opacity-0" : "animate-pulse opacity-100",
        )}
      />
      <Image
        {...props}
        alt={alt}
        className={cn(
          "transition-[opacity,transform] duration-700 ease-out",
          loaded ? "scale-100 opacity-100" : "scale-[1.02] opacity-0",
          className,
        )}
        onLoad={(event) => {
          setLoaded(true);
          onLoad?.(event);
        }}
      />
    </div>
  );
}
