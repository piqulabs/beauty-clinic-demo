"use client";

import { useState } from "react";

import { cn } from "@/lib/utils";

type MapEmbedProps = {
  title: string;
  src: string;
  className?: string;
};

export function MapEmbed({ title, src, className }: MapEmbedProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div
      className={cn(
        "overflow-hidden rounded-[16px] border border-border bg-background",
        className,
      )}
    >
      {!loaded ? (
        <button
          type="button"
          onClick={() => setLoaded(true)}
          className="flex h-56 w-full flex-col items-center justify-center gap-2 px-6 text-center transition-[background-color,transform] duration-300 hover:bg-foreground/[0.03] active:scale-[0.99] md:hidden"
        >
          <span className="text-sm font-semibold text-foreground">
            Lihat peta lokasi
          </span>
          <span className="text-xs text-muted">Ketuk untuk memuat Google Maps</span>
        </button>
      ) : null}
      <iframe
        title={title}
        src={src}
        className={cn(
          "h-56 w-full border-0",
          !loaded && "hidden md:block",
        )}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}
