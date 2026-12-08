/**
 * Videos de fondo del hero: se reproducen solos, sin sonido, uno detrás de otro
 * con un fundido suave, y vuelven a empezar. Cada video lleva su texto (ver
 * components/cinematic-hero.tsx). Un video que no carga se saltea.
 */
export const CINEMA_VIDEOS = [
  { src: "/vid/hero.mp4", mobileSrc: "/vid/hero-mobile.mp4", poster: "/vid/hero-poster.jpg" },
  { src: "/vid/vino-web.mp4", mobileSrc: "/vid/vino-mobile.mp4", poster: "/vid/vino-poster.jpg" },
  { src: "/vid/montana-web.mp4", mobileSrc: "/vid/montana-mobile.mp4", poster: "/vid/montana-poster.jpg" },
];

/** Segundos que dura el fundido entre un video y el siguiente. */
export const CINEMA_FADE = 1.4;

/** Imagen del hero si no hay videos. */
export const CINEMA_FALLBACK_IMAGE = "/img/hero.jpg";
