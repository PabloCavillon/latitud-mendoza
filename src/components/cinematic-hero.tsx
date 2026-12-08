"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { CINEMA_CHAPTER_IMAGES, CINEMA_FADE, CINEMA_VIDEOS } from "@/lib/cinema";

export type CinemaChapter = {
  eyebrow: string;
  title: string;
  text?: string;
  cta?: { href: string; label: string };
};

/**
 * Videos apilados: el activo se ve y el resto queda transparente. Poco antes de
 * que termine uno, arranca el siguiente y se funden (CSS, `data-on`). Avisa qué
 * video está activo para que el texto cambie junto con él.
 */
function VideoPlaylist({ onChange }: { onChange: (i: number) => void }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const onChangeRef = useRef(onChange);
  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const all = Array.from(root.querySelectorAll<HTMLVideoElement>("video"));
    let vids = all;
    let cur = 0;
    let switching = false;

    const play = (v: HTMLVideoElement) => {
      v.currentTime = 0;
      v.play().catch(() => {});
    };
    const show = (i: number) => {
      vids.forEach((v, k) => v.toggleAttribute("data-on", k === i));
      onChangeRef.current(all.indexOf(vids[i]));
    };

    // Un video cuyo archivo no existe queda en NETWORK_NO_SOURCE: se saca de la ronda.
    const prune = () => {
      const keep = vids[cur];
      vids = vids.filter((v) => v === keep || v.networkState !== HTMLMediaElement.NETWORK_NO_SOURCE);
      cur = Math.max(0, vids.indexOf(keep));
    };

    const next = () => {
      prune();
      if (vids.length < 2) return;
      switching = true;
      const from = vids[cur];
      cur = (cur + 1) % vids.length;
      play(vids[cur]);
      show(cur);
      window.setTimeout(() => {
        from.pause();
        switching = false;
      }, CINEMA_FADE * 1000 + 100);
    };

    const onTime = (e: Event) => {
      const v = e.currentTarget as HTMLVideoElement;
      if (v !== vids[cur] || switching || !v.duration) return;
      if (v.duration - v.currentTime <= CINEMA_FADE) next();
    };
    // Con un solo video (o si los demás fallan) se repite.
    const onEnded = (e: Event) => {
      const v = e.currentTarget as HTMLVideoElement;
      if (v === vids[cur] && !switching) play(v);
    };

    all.forEach((v) => {
      v.addEventListener("timeupdate", onTime);
      v.addEventListener("ended", onEnded);
    });
    show(0);
    play(vids[0]);

    // Pausar si el hero no está en pantalla, para no gastar batería.
    const io = new IntersectionObserver(([e]) => {
      const v = vids[cur];
      if (!v) return;
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    });
    io.observe(root);

    return () => {
      io.disconnect();
      all.forEach((v) => {
        v.removeEventListener("timeupdate", onTime);
        v.removeEventListener("ended", onEnded);
        v.pause();
      });
    };
  }, []);

  return (
    <div ref={rootRef} aria-hidden="true" className="cine-video absolute inset-0 -z-10">
      {CINEMA_VIDEOS.map((v, i) => (
        <video
          key={v.src}
          className="cine-clip absolute inset-0 size-full object-cover object-center"
          muted
          playsInline
          preload={i === 0 ? "auto" : "metadata"}
          poster={v.poster}
          data-on={i === 0 ? "" : undefined}
        >
          <source src={v.mobileSrc} type="video/mp4" media="(max-width: 767px)" />
          <source src={v.src} type="video/mp4" />
        </video>
      ))}
    </div>
  );
}

/**
 * Hero de una pantalla con videos de fondo que se funden entre sí. Cada video
 * tiene su texto: el primero muestra la presentación (intro) y los siguientes,
 * un capítulo cada uno. Los capítulos que sobran (más textos que videos) no se
 * muestran. Con movimiento reducido queda la imagen fija con la presentación.
 */
export function CinematicHero({
  alt,
  intro,
  chapters,
}: {
  alt: string;
  intro: ReactNode;
  chapters: CinemaChapter[];
  /** Ya no se usa (el hero no depende del scroll); se acepta por compatibilidad. */
  scrollCue?: string;
}) {
  const [active, setActive] = useState(0);
  const slides = Math.max(1, CINEMA_VIDEOS.length);
  const shown = chapters.slice(0, slides - 1);

  return (
    <section className="cine relative bg-stone-900" aria-label={alt}>
      <div className="cine-stage relative isolate flex min-h-svh overflow-hidden">
        <Image
          src={CINEMA_VIDEOS[0]?.poster ?? CINEMA_CHAPTER_IMAGES[0]}
          alt={alt}
          fill
          sizes="100vw"
          priority
          suppressHydrationWarning
          className="cine-poster hero-media -z-20 object-cover object-center"
        />
        {CINEMA_VIDEOS.length > 0 && <VideoPlaylist onChange={setActive} />}
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-black/70 via-black/35 to-black/5" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-56 bg-gradient-to-t from-black/60 to-transparent" />
        <div aria-hidden="true" className="cine-grain pointer-events-none absolute inset-0 -z-10" />

        <div className="relative mx-auto flex w-full max-w-7xl items-center px-5 pt-28 pb-16 sm:px-6">
          <div className="grid w-full">
            <div data-on={active === 0 ? "" : undefined} aria-hidden={active !== 0} className="cine-slide [grid-area:1/1]">
              {intro}
            </div>
            {shown.map((c, i) => (
              <div
                key={c.title}
                data-on={active === i + 1 ? "" : undefined}
                aria-hidden={active !== i + 1}
                className="cine-slide max-w-2xl self-center text-white [grid-area:1/1]"
              >
                <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.22em] text-brand-sand uppercase drop-shadow">
                  <span aria-hidden="true" className="h-px w-10 bg-brand-sand/80" />
                  {c.eyebrow}
                </p>
                {/* <p> y no <h2>: son textos que rotan con el video; el único título del hero es el h1. */}
                <p className="mt-5 text-4xl leading-[1.04] font-semibold tracking-tight text-balance drop-shadow-md sm:text-6xl lg:text-7xl">
                  {c.title}
                </p>
                {c.text && (
                  <p className="mt-5 max-w-xl text-base leading-relaxed text-stone-100 drop-shadow sm:text-lg">{c.text}</p>
                )}
                {c.cta && (
                  <a
                    href={c.cta.href}
                    tabIndex={active === i + 1 ? undefined : -1}
                    className="mt-8 inline-flex h-13 items-center gap-2 rounded-full bg-brand-sand px-8 text-sm font-semibold text-brand-charcoal shadow-lg transition-colors hover:bg-white"
                  >
                    {c.cta.label}
                    <span aria-hidden="true">→</span>
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Indicador del video activo */}
        {slides > 1 && (
          <div aria-hidden="true" className="cine-dots absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-2">
            {Array.from({ length: slides }, (_, i) => (
              <span
                key={i}
                data-active={active === i ? "" : undefined}
                className="cine-dot block h-[3px] w-6 rounded-full bg-white/35 transition-all duration-500"
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
