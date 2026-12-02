/** Utilidades de formato y de rutas de archivos. */

const priceFormatter = new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 });

/** Precio en pesos. Precio 0 (o inválido) = "Consultar", para productos con precios por cantidad. */
export const formatPrice = (value: number) => (value > 0 ? priceFormatter.format(value) : 'Consultar');

/**
 * Raíz del sitio, válida para cualquier página aunque esté en una subcarpeta.
 *  - Producción: el JS vive en <raíz>/assets/, la raíz es su carpeta padre.
 *  - Desarrollo (npm run dev): Vite sirve todo desde "/".
 */
const SITE_ROOT = import.meta.env.DEV ? '/' : new URL(/* @vite-ignore */ '../', import.meta.url).href;

/**
 * Convierte una ruta del catálogo en una URL utilizable.
 *  - URLs absolutas (https://, data:, blob:) se devuelven tal cual.
 *  - Rutas relativas ("img/foto.jpg") se resuelven contra la raíz del sitio.
 *  - Se quita una "/" inicial por error frecuente.
 */
export function assetUrl(path: string): string {
  if (/^(https?:|data:|blob:)/i.test(path)) return path;
  return SITE_ROOT + path.replace(/^\/+/, '');
}

/**
 * CLOUDINARY: si la URL es de Cloudinary y no trae transformaciones propias,
 * se inserta "f_auto,q_auto,w_<ancho>" para que entregue la imagen achicada y
 * en el mejor formato (webp/avif). Si ya trae transformaciones, se respeta.
 */
const CLOUDINARY_RE = /^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)(.+)$/i;

export function cloudinaryUrl(url: string, width: number): string {
  const m = CLOUDINARY_RE.exec(url);
  if (!m) return url;
  const [, prefix, rest] = m;
  const firstSegment = rest.split('/')[0];
  const hasTransform = /(^|,)[a-z]{1,3}_[^/]+/.test(firstSegment) && !/^v\d+$/.test(firstSegment);
  return hasTransform ? url : `${prefix}f_auto,q_auto,w_${width}/${rest}`;
}

/** Tamaños pedidos a Cloudinary: miniatura (cards), grande (detalle) y portada. */
export const IMG_THUMB = 600;
export const IMG_FULL = 1400;
export const IMG_BANNER = 1600;

/** Imagen genérica para productos sin fotos. */
export const PLACEHOLDER_IMAGE = assetUrl('placeholder.svg');

/** Imagen de un producto (optimizada si es de Cloudinary), o la genérica si no tiene. */
export function productImage(images: string[], index = 0, width = IMG_THUMB): string {
  const img = images[index] ?? images[0];
  return img ? cloudinaryUrl(assetUrl(img), width) : PLACEHOLDER_IMAGE;
}
