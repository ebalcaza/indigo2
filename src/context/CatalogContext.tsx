import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from 'react';
import * as repo from '../data/catalogRepository';
import { buildCategoryTree } from '../data/queries';
import type { Catalog, CategoryNode } from '../types';
import { assetUrl } from '../utils/format';

interface CatalogContextValue {
  catalog: Catalog | null;
  tree: CategoryNode[];
  loading: boolean;
  error: string | null;
}

const CatalogContext = createContext<CatalogContextValue | null>(null);
const DEFAULT_FAVICON = assetUrl('favicon.svg');

/** PROVIDER: carga el catálogo UNA vez y lo comparte; filtrar y paginar es instantáneo. */
export function CatalogProvider({ children }: { children: ReactNode }) {
  const [catalog, setCatalog] = useState<Catalog | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    repo
      .fetchPublishedCatalog()
      .then(setCatalog)
      .catch((e: Error) => setError(e.message));
  }, []);

  const tree = useMemo(() => buildCategoryTree(catalog?.categorias ?? []), [catalog]);

  // Nombre de la tienda en la pestaña y logo como favicon.
  const nombre = catalog?.config.nombreTienda;
  const logo = catalog?.config.logoUrl;
  useEffect(() => {
    if (nombre) document.title = `${nombre} · Catálogo de productos`;
  }, [nombre]);
  useEffect(() => {
    const link = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (!link) return;
    link.removeAttribute('type');
    link.href = logo ? assetUrl(logo) : DEFAULT_FAVICON;
  }, [logo]);

  const value: CatalogContextValue = { catalog, tree, loading: !catalog && !error, error: catalog ? null : error };
  return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>;
}

export function useCatalog(): CatalogContextValue {
  const ctx = useContext(CatalogContext);
  if (!ctx) throw new Error('useCatalog debe usarse dentro de <CatalogProvider>');
  return ctx;
}
