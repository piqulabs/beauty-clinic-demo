"use client";

import { MessageCircle } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { siteConfig } from "@/data/site";
import { cn, getWhatsAppUrl } from "@/lib/utils";

type WhatsAppButtonProps = {
  source?: string;
  compact?: boolean;
  className?: string;
  elevated?: boolean;
};

export function WhatsAppButton({
  source = "fab",
  compact = false,
  className,
  elevated = true,
}: WhatsAppButtonProps) {
  const href = getWhatsAppUrl(siteConfig.contact.whatsapp);

  if (compact) {
    return (
      <Button
        asChild
        variant="whatsapp"
        size="iconSm"
        className={cn(className)}
        aria-label="Chat via WhatsApp"
      >
        <Link
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          data-analytics="whatsapp_click"
          data-source={source}
        >
          <MessageCircle className="size-5" />
        </Link>
      </Button>
    );
  }

  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat via WhatsApp"
      data-analytics="whatsapp_click"
      data-source={source}
      className={cn(
        "inline-flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-0.5 md:size-[60px]",
        elevated && "shadow-[0_4px_16px_rgba(0,0,0,0.12)]",
        className,
      )}
    >
      <MessageCircle className="size-6" />
    </Link>
  );
}
