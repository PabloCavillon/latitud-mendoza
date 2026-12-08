// Datos de contacto compartidos entre la home, las páginas de detalle y el footer.
export const WA_NUM = "5492612051316";
export const wa = (msg: string) => `https://wa.me/${WA_NUM}?text=${encodeURIComponent(msg)}`;
export const WA_GENERAL = wa("Hola Latitud Mendoza! Quiero consultar por un viaje.");
export const WA_GUARDIA = `https://wa.me/5492617607432?text=${encodeURIComponent("Hola Latitud Mendoza! Necesito ayuda, guardia en viaje.")}`;
export const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Latitud+Mendoza+Av.+Espa%C3%B1a+808+Mendoza";
export const IG_URL = "https://www.instagram.com/latitud_mendoza/";
