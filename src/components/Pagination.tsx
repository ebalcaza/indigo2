interface PaginationProps {
  page: number;
  totalPages: number;
  total: number;
  limit: number;
  onPageChange: (page: number) => void;
  onLimitChange: (limit: number) => void;
  limitOptions?: number[];
}

/** Calcula qué números de página mostrar: 1 … 4 5 [6] 7 8 … 20 */
function pageWindow(page: number, totalPages: number): (number | '…')[] {
  const pages = new Set([1, totalPages, page - 1, page, page + 1]);
  const sorted = [...pages].filter((p) => p >= 1 && p <= totalPages).sort((a, b) => a - b);
  const out: (number | '…')[] = [];
  sorted.forEach((p, i) => {
    if (i > 0 && p - sorted[i - 1] > 1) out.push('…');
    out.push(p);
  });
  return out;
}

/** Paginador único: elegir cantidad por página y navegar. */
export function Pagination({
  page,
  totalPages,
  total,
  limit,
  onPageChange,
  onLimitChange,
  limitOptions = [6, 12, 24, 48],
}: PaginationProps) {
  const options = limitOptions.includes(limit) ? limitOptions : [...limitOptions, limit].sort((a, b) => a - b);

  return (
    <nav className="mt-6 flex flex-col items-center justify-between gap-3 sm:flex-row" aria-label="Paginación">
      <label className="flex items-center gap-2 text-sm text-muted">
        Mostrar
        <select className="input w-auto py-1" value={limit} onChange={(e) => onLimitChange(Number(e.target.value))}>
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        por página · {total} en total
      </label>

      <div className="flex flex-wrap items-center gap-1">
        <button className="btn-ghost px-3 py-1" disabled={page <= 1} onClick={() => onPageChange(page - 1)}>
          ‹ <span className="hidden sm:inline">Anterior</span>
        </button>
        {pageWindow(page, totalPages).map((p, i) =>
          p === '…' ? (
            <span key={`gap-${i}`} className="px-2 text-muted">
              …
            </span>
          ) : (
            <button
              key={p}
              className={p === page ? 'btn-primary px-3 py-1' : 'btn-ghost px-3 py-1'}
              aria-current={p === page ? 'page' : undefined}
              onClick={() => onPageChange(p)}
            >
              {p}
            </button>
          ),
        )}
        <button className="btn-ghost px-3 py-1" disabled={page >= totalPages} onClick={() => onPageChange(page + 1)}>
          <span className="hidden sm:inline">Siguiente</span> ›
        </button>
      </div>
    </nav>
  );
}
