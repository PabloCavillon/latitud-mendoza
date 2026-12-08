"use client";

// Galería horizontal de postales: auto-avance suave (con pausa accesible),
// arrastre con mouse y swipe táctil nativo. Sin pin ni secuestro de scroll.

import { useEffect, useRef, useState, useSyncExternalStore, type PointerEvent, type ReactNode } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";

export type Postale = {
  img: string;
  alt: string;
  title: string;
  label: string;
  href: string;
};

const AUTOPLAY_MS = 4500;

function cardStep(el: HTMLDivElement) {
  const first = el.firstElementChild as HTMLElement | null;
  const gap = parseFloat(getComputedStyle(el).columnGap) || 24;
  return first ? first.getBoundingClientRect().width + gap : 400;
}

function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
function getReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function PostalesGallery({ posts }: { posts: Postale[] }) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const drag = useRef({ down: false, startX: 0, startScroll: 0, moved: false });
  const direction = useRef(1);
  const [dragging, setDragging] = useState(false);
  const [paused, setPaused] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  const [inView, setInView] = useState(true);
  const reducedMotion = useSyncExternalStore(subscribeReducedMotion, getReducedMotion, () => false);

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Auto-avance: va y vuelve en los extremos, y se detiene al interactuar.
  useEffect(() => {
    const el = viewportRef.current;
    if (!el || paused || hovering || focused || dragging || !inView || reducedMotion) return;
    const id = window.setInterval(() => {
      const max = el.scrollWidth - el.clientWidth;
      if (max <= 0) return;
      if (direction.current > 0 && el.scrollLeft >= max - 4) direction.current = -1;
      if (direction.current < 0 && el.scrollLeft <= 4) direction.current = 1;
      el.scrollBy({ left: direction.current * cardStep(el), behavior: "smooth" });
    }, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [paused, hovering, focused, dragging, inView, reducedMotion]);

  function go(delta: number) {
    const el = viewportRef.current;
    if (el) el.scrollBy({ left: delta * cardStep(el), behavior: "smooth" });
  }

  function onPointerDown(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType === "touch" || !viewportRef.current) return;
    drag.current = { down: true, startX: e.clientX, startScroll: viewportRef.current.scrollLeft, moved: false };
    viewportRef.current.setPointerCapture(e.pointerId);
    setDragging(true);
  }

  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    const el = viewportRef.current;
    if (!el || !drag.current.down) return;
    const dx = e.clientX - drag.current.startX;
    if (Math.abs(dx) > 4) drag.current.moved = true;
    el.scrollLeft = drag.current.startScroll - dx;
  }

  function endDrag() {
    drag.current.down = false;
    setDragging(false);
  }

  function onClickCapture(e: React.MouseEvent) {
    if (drag.current.moved) {
      e.preventDefault();
      e.stopPropagation();
      drag.current.moved = false;
    }
  }

  const row: ReactNode = posts.map((post) => (
    <a
      key={post.title}
      href={post.href}
      target="_blank"
      rel="noopener"
      draggable={false}
      className="group relative h-[26rem] w-[78vw] max-w-[380px] shrink-0 snap-start overflow-hidden rounded-2xl shadow-lg"
      aria-label={`${post.title}. ${post.label}. Consultar por WhatsApp.`}
    >
      <Image
        src={post.img}
        alt={post.alt}
        fill
        draggable={false}
        sizes="(max-width: 640px) 78vw, 380px"
        loading="lazy"
        suppressHydrationWarning
        className="zoom-child object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" aria-hidden="true" />
      <div className="absolute right-0 bottom-0 left-0 p-6 text-white">
        <span className="block text-2xl font-semibold">{post.title}</span>
        <span className="mt-1 block text-sm font-semibold text-brand-sand">{post.label}</span>
      </div>
    </a>
  ));

  return (
    <section aria-label="Postales de la temporada" className="overflow-hidden py-16 lg:py-24">
      <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-4 px-5 sm:px-6">
        <div>
          <h2 className="max-w-xl text-3xl font-semibold tracking-tight text-balance text-slate-900 sm:text-4xl lg:text-[2.75rem]">
            Postales de la temporada
          </h2>
          <span aria-hidden="true" className="mt-4 block h-1 w-16 rounded-full bg-brand-terracotta" />
        </div>
        <div className="flex items-center gap-2">
          <p className="mr-2 hidden text-sm font-semibold text-stone-500 sm:block">
            Se mueve sola · arrastrá para explorar
          </p>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Reanudar carrusel" : "Pausar carrusel"}
            className="inline-flex size-10 items-center justify-center rounded-full border border-stone-300 bg-white/80 text-stone-700 transition-colors hover:border-brand-terracotta hover:text-brand-terracotta"
          >
            {paused ? <Play className="size-4" aria-hidden="true" /> : <Pause className="size-4" aria-hidden="true" />}
          </button>
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Postal anterior"
            className="inline-flex size-10 items-center justify-center rounded-full border border-stone-300 bg-white/80 text-stone-700 transition-colors hover:border-brand-terracotta hover:text-brand-terracotta"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Postal siguiente"
            className="inline-flex size-10 items-center justify-center rounded-full border border-stone-300 bg-white/80 text-stone-700 transition-colors hover:border-brand-terracotta hover:text-brand-terracotta"
          >
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="relative mt-10">
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 z-10 w-6 bg-gradient-to-r from-background to-transparent sm:w-12" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 z-10 w-6 bg-gradient-to-l from-background to-transparent sm:w-12" />
        <div
          ref={viewportRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onLostPointerCapture={endDrag}
          onPointerEnter={() => setHovering(true)}
          onPointerLeave={() => setHovering(false)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onClickCapture={onClickCapture}
          className={cn(
            "no-scrollbar flex gap-6 overflow-x-auto px-5 pt-2 pb-4 select-none sm:px-6 lg:px-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))]",
            dragging ? "cursor-grabbing [scroll-snap-type:none]" : "cursor-grab snap-x snap-mandatory",
          )}
          style={{ touchAction: "pan-x pan-y" }}
          role="region"
          aria-roledescription="carrusel"
          aria-label="Postales de la temporada"
        >
          {row}
        </div>
      </div>
    </section>
  );
}
