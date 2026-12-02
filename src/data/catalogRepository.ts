import type { Catalog, Category, Product, StoreConfig } from '../types';
import { assetUrl } from '../utils/format';

/*
 * PATRÓN REPOSITORY: único lugar que sabe DE DÓNDE salen los datos
 * (public/data/tienda.json). Si algún día hay una API, solo cambia este archivo.
 */

const DATA_URL = assetUrl('data/tienda.json');

export const DEFAULT_CONFIG: StoreConfig = {
  nombreTienda: 'Indigo',
  whatsappNumero: '',
  instagramUrl: '',
  logoUrl: null,
  bannerUrl: '',
  bienvenida: '',
};

/** Completa valores faltantes y corrige tipos: un JSON editado a mano con un campo de menos no rompe la página. */
export function normalizeCatalog(raw: unknown): Catalog {
  const data = (raw ?? {}) as Partial<Catalog>;
  const config: StoreConfig = { ...DEFAULT_CONFIG, ...(data.config ?? {}) };
  config.whatsappNumero = String(config.whatsappNumero ?? '').replace(/\D/g, '');

  const categorias: Category[] = (Array.isArray(data.categorias) ? data.categorias : []).map((c) => ({
    id: Number(c.id),
    nombre: String(c.nombre ?? ''),
    parentId: c.parentId == null ? null : Number(c.parentId),
  }));

  const productos: Product[] = (Array.isArray(data.productos) ? data.productos : []).map((p) => ({
    id: Number(p.id),
    titulo: String(p.titulo ?? ''),
    descripcion: String(p.descripcion ?? ''),
    precio: Number(p.precio) || 0,
    disponible: p.disponible !== false,
    categoriaId: p.categoriaId == null ? null : Number(p.categoriaId),
    imagenes: Array.isArray(p.imagenes) ? p.imagenes.map(String).filter(Boolean) : [],
    fecha: String(p.fecha ?? ''),
  }));

  return { version: Number(data.version) || 1, config, categorias, productos };
}

/** Descarga el catálogo. `no-cache` evita ver una versión vieja tras publicar. */
export async function fetchPublishedCatalog(): Promise<Catalog> {
  const res = await fetch(DATA_URL, { cache: 'no-cache' });
  if (!res.ok) throw new Error(`No se pudo cargar el catálogo (${res.status}).`);
  return normalizeCatalog(await res.json());
}
