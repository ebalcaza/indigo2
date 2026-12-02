import { useCallback, useMemo, useRef, useState } from 'react';
import { paginate } from '../data/queries';

/**
 * Hook para las listas paginadas con opción de elegir cuántos productos ver por página.
 * La lista completa ya está en memoria: solo se corta la página visible.
 *
 * @param items        lista completa (ya filtrada y ordenada).
 * @param resetKey     cadena que identifica los filtros; si cambia, vuelve a la página 1.
 * @param initialLimit elementos por página iniciales.
 */
export function usePagination<T>(items: T[], resetKey = '', initialLimit = 12) {
  const [page, setPage] = useState(1);
  const [limit, setLimitState] = useState(initialLimit);

  // Al cambiar los filtros se vuelve a la primera página (durante el render, sin efecto extra).
  const lastKey = useRef(resetKey);
  if (lastKey.current !== resetKey) {
    lastKey.current = resetKey;
    if (page !== 1) setPage(1);
  }

  const result = useMemo(() => paginate(items, page, limit), [items, page, limit]);

  const setLimit = useCallback((l: number) => {
    setLimitState(l);
    setPage(1);
  }, []);

  const changePage = useCallback((p: number) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return { ...result, setPage: changePage, setLimit };
}
