import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import App from './App';
import { CatalogProvider } from './context/CatalogContext';
import { FavoritesProvider } from './context/FavoritesContext';
import { ModalProvider } from './context/ModalContext';
import { ThemeProvider } from './context/ThemeContext';
import './index.css';

/*
 * Punto de entrada. HashRouter (URLs con #/...) porque GitHub Pages es hosting
 * estático y daría 404 al recargar /productos/3.
 */
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <ThemeProvider>
        <ModalProvider>
          <CatalogProvider>
            <FavoritesProvider>
              <App />
            </FavoritesProvider>
          </CatalogProvider>
        </ModalProvider>
      </ThemeProvider>
    </HashRouter>
  </StrictMode>,
);
