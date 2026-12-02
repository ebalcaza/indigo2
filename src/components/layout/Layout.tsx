import { useCallback, useState } from 'react';
import { Outlet } from 'react-router-dom';
import { useCatalog } from '../../context/CatalogContext';
import { ErrorMessage, Spinner } from '../Feedback';
import { InstagramIcon, WhatsAppIcon } from '../Icons';
import { Sidebar } from './Sidebar';
import { TopNavbar } from './TopNavbar';

/**
 * Estructura común: navbar superior + menú lateral + contenido + botones
 * flotantes de contacto. Mientras el catálogo se descarga muestra un spinner;
 * si falla, el error. Así las páginas hijas asumen que `catalog` existe.
 */
export function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const closeSidebar = useCallback(() => setSidebarOpen(false), []);
  const { catalog, loading, error } = useCatalog();

  return (
    <div className="flex min-h-screen flex-col">
      <TopNavbar onMenuClick={() => setSidebarOpen(true)} />
      <Sidebar open={sidebarOpen} onClose={closeSidebar} />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6">
        {loading ? <Spinner /> : error ? <ErrorMessage message={error} /> : <Outlet />}
      </main>
      <footer className="py-6 pb-24 text-center text-xs text-muted">
        {catalog?.config.nombreTienda} · {new Date().getFullYear()}
      </footer>
      <FloatingContacts />
    </div>
  );
}

/** Botones flotantes de WhatsApp e Instagram (los que tenía el Indigo original). */
function FloatingContacts() {
  const { catalog } = useCatalog();
  const wa = catalog?.config.whatsappNumero;
  const ig = catalog?.config.instagramUrl;
  if (!wa && !ig) return null;

  const cls = 'flex h-12 w-12 items-center justify-center rounded-full text-white shadow-soft transition hover:scale-110';
  return (
    <div className="fixed bottom-5 right-5 z-20 flex flex-col gap-3">
      {ig && (
        <a
          href={ig}
          target="_blank"
          rel="noopener noreferrer"
          className={cls}
          style={{ background: 'linear-gradient(45deg,#f09433,#dc2743,#bc1888)' }}
          aria-label="Instagram de Indigo"
        >
          <InstagramIcon size={24} />
        </a>
      )}
      {wa && (
        <a
          href={`https://wa.me/${wa}?text=${encodeURIComponent('Hola Indigo, quiero más información sobre un producto...')}`}
          target="_blank"
          rel="noopener noreferrer"
          className={`${cls} bg-[#25D366]`}
          aria-label="Escribir por WhatsApp"
        >
          <WhatsAppIcon size={26} />
        </a>
      )}
    </div>
  );
}
