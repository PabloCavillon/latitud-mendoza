import type { ReactNode } from "react";

/**
 * Wrapper neutro: el contenido se renderiza siempre visible.
 * (Una versión previa lo ocultaba hasta el scroll y las capturas de página
 * completa salían en blanco; el único momento de entrada queda en el hero.)
 */
export function Reveal({
  children,
  className,
  delay: _delay,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return <div className={className}>{children}</div>;
}
