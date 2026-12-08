/**
 * Configuración del hero cinematográfico.
 *
 * Hoy usa fotos (modo "fotos"): cada capítulo hace un zoom lento atado al
 * scroll y se funde con el siguiente.
 *
 * Para pasar a video (modo "frames"): exportá el clip a imágenes numeradas en
 * public/frames/hero/ (0001.webp, 0002.webp, …) y poné en `count` cuántas son.
 * Con count > 0 el canvas dibuja el frame que corresponde al scroll.
 */
export const CINEMA_FRAMES = {
  dir: "/frames/hero",
  count: 0,
  ext: "webp",
  digits: 4,
  /** En celulares se usa 1 de cada `mobileStep` frames para cargar menos. */
  mobileStep: 2,
};

/**
 * Videos de fondo del hero: se reproducen solos, sin sonido, uno detrás de otro
 * con un fundido suave, y vuelven a empezar. Si la lista tiene videos,
 * reemplazan a las fotos y a los frames. Un video que no carga se saltea.
 */
export const CINEMA_VIDEOS = [
  { src: "/vid/hero.mp4", mobileSrc: "/vid/hero-mobile.mp4", poster: "/vid/hero-poster.jpg" },
  { src: "/vid/vino-web.mp4", mobileSrc: "/vid/vino-mobile.mp4", poster: "/vid/vino-poster.jpg" },
  { src: "/vid/montana-web.mp4", mobileSrc: "/vid/montana-mobile.mp4", poster: "/vid/montana-poster.jpg" },
];

/** Segundos que dura el fundido entre un video y el siguiente. */
export const CINEMA_FADE = 1.4;

/** Fotos de cada capítulo, en orden (modo fotos). */
export const CINEMA_CHAPTER_IMAGES = [
  "/img/hero.jpg",
  "/img/cava.jpg",
  "/img/norte.jpg",
  "/img/playa.webp",
];

export function framePath(i: number) {
  const { dir, digits, ext } = CINEMA_FRAMES;
  return `${dir}/${String(i + 1).padStart(digits, "0")}.${ext}`;
}
