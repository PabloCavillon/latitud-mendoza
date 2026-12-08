/**
 * Interludio: una frase que se enciende palabra por palabra mientras la
 * sección queda fija en pantalla. CSS puro (animation-timeline: view()),
 * sin soporte o con movimiento reducido se ve la frase completa.
 * Las palabras entre *asteriscos* van resaltadas.
 */
export function Statement({ text }: { text: string }) {
  const words = text.split(/\s+/).filter(Boolean);
  const n = words.length;
  return (
    <section className="statement relative bg-brand-charcoal text-white">
      <div className="statement-stage sticky top-0 flex min-h-svh items-center">
        <p className="mx-auto max-w-5xl px-5 py-24 text-center text-4xl leading-[1.12] font-semibold tracking-tight text-balance sm:px-6 sm:text-6xl lg:text-7xl">
          {words.map((w, i) => {
            const accent = w.startsWith("*");
            const clean = w.replace(/\*/g, "");
            // Cada palabra se enciende en su propio tramo del recorrido fijo.
            const a = 8 + (i / n) * 72;
            return (
              <span key={i}>
                <span
                  className={`statement-word ${accent ? "text-brand-sand" : ""}`}
                  style={{ "--a": `${a.toFixed(1)}%`, "--b": `${(a + 10).toFixed(1)}%` } as React.CSSProperties}
                >
                  {clean}
                </span>
                {i < n - 1 ? " " : ""}
              </span>
            );
          })}
        </p>
      </div>
    </section>
  );
}
