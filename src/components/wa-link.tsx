"use client";

import type { ReactNode } from "react";
import { useLang } from "@/components/locale-provider";
import { waHref, waMessage, type WaKind } from "@/lib/i18n";

/** Link de WhatsApp cuyo mensaje precargado sigue el idioma elegido en el nav. */
export function WaLink({
  kind = "info",
  topic,
  className,
  ariaLabel,
  children,
}: {
  kind?: WaKind;
  topic?: string;
  className?: string;
  ariaLabel?: string;
  children: ReactNode;
}) {
  const { lang } = useLang();
  return (
    <a
      href={waHref(waMessage(lang, kind, topic))}
      target="_blank"
      rel="noopener"
      className={className}
      aria-label={ariaLabel}
    >
      {children}
    </a>
  );
}
