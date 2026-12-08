"use client";

import type { ReactNode } from "react";
import { useLang } from "@/components/locale-provider";
import { WA_GUARDIA_NUMBER, waHref, waMessage, type WaKind } from "@/lib/i18n";

/** Link de WhatsApp cuyo mensaje precargado sigue el idioma de la página. */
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
  const number = kind === "guardia" ? WA_GUARDIA_NUMBER : undefined;
  return (
    <a
      href={waHref(waMessage(lang, kind, topic), number)}
      target="_blank"
      rel="noopener"
      className={className}
      aria-label={ariaLabel}
    >
      {children}
    </a>
  );
}
