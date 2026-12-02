/*
 * Tipos compartidos.
 * El modelo de datos completo es public/data/tienda.json (forma de `Catalog`).
 * Si se agrega un campo nuevo: 1) declararlo aquí, 2) darle valor por defecto
 * en data/catalogRepository.ts (normalizeCatalog).
 */

/** Configuración general de la tienda. */
export interface StoreConfig {
  nombreTienda: string;
  /** Número del vendedor, solo dígitos con código de país (ej: 5491112345678). */
  whatsappNumero: string;
  /** Enlace al Instagram (botón flotante). Vacío = no se muestra. */
  instagramUrl: string;
  /** Logo y favicon. null = ícono por defecto. */
  logoUrl: string | null;
  /** Imagen de portada de la página principal. Vacío = sin portada. */
  bannerUrl: string;
  /** Texto corto bajo el título en la página principal. */
  bienvenida: string;
}

/** Categoría (tipo/subtipo), en lista plana con parentId. */
export interface Category {
  id: number;
  nombre: string;
  /** null = categoría raíz. */
  parentId: number | null;
}

/** Categoría con hijos: se arma en memoria a partir de la lista plana. */
export interface CategoryNode extends Category {
  children: CategoryNode[];
}

export interface Product {
  id: number;
  titulo: string;
  descripcion: string;
  /** 0 = "Consultar precio" (productos con precios por cantidad, en la descripción). */
  precio: number;
  /** false = se muestra con la marca "No disponible" y no se puede comprar. */
  disponible: boolean;
  categoriaId: number | null;
  /** Rutas relativas (img/foto.jpg) o URLs absolutas (https://...). Vacío = imagen genérica. */
  imagenes: string[];
  /** Fecha de alta AAAA-MM-DD; se usa para ordenar por "más recientes". */
  fecha: string;
}

/** Contenido completo de public/data/tienda.json. */
export interface Catalog {
  version: number;
  config: StoreConfig;
  categorias: Category[];
  productos: Product[];
}

/** Resultado de una consulta paginada. */
export interface Paginated<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
