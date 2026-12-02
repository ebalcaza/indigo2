# Indigo — catálogo virtual (versión 2)

Catálogo online **estático** de Indigo: los visitantes ven los productos con fotos, filtran por tipo, buscan, guardan favoritos y piden por **WhatsApp**. Sin servidor ni base de datos: se publica gratis en **GitHub Pages**.

Es la reconstrucción de la primera versión de Indigo (HTML + Bootstrap + JS) usando la arquitectura de DonVivero (React + Vite + TypeScript + Tailwind).

## Inicio rápido

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # genera dist/
```

## Cómo se cargan los productos

Todo está en `public/data/tienda.json`:

- `config`: nombre, WhatsApp, Instagram, logo, portada y texto de bienvenida.
- `categorias`: lista plana con `parentId` (Bazar › Tazas, Útiles › Tarjetas, etc.).
- `productos`: título, descripción, precio, disponibilidad, categoría e imágenes (URLs de Cloudinary).

Notas:
- `precio: 0` muestra **"Consultar precio"** (ej: tarjetas de presentación, cuyos precios por cantidad van en la descripción).
- `"disponible": false` muestra la marca "No disponible" y desactiva el botón de pedido.
- `fecha` define el orden "Más recientes".

Al subir una nueva versión del JSON a `main`, GitHub Actions vuelve a publicar el sitio
(una sola vez: Settings → Pages → Source: "GitHub Actions").

## Estructura

```
indigo/
├── .github/workflows/deploy.yml   Publicación automática
├── public/data/tienda.json        Todos los datos de la tienda
├── public/                        favicon, logo, placeholder
└── src/
    ├── data/        Repositorio (carga del JSON) y consultas (filtrar, ordenar, paginar)
    ├── context/     Catálogo, favoritos, tema, ventanas modales
    ├── components/  Piezas de interfaz (cards, paginador, menú lateral...)
    ├── pages/       Inicio, detalle de producto, favoritos
    └── themes/      Índigo (por defecto), Medianoche, Claro
```

## Pendientes

- Reemplazar `public/logo.svg` y `public/favicon.svg` (provisorios) por el logo real de Indigo.
- Revisar que las imágenes carguen (ver nota de versiones de Cloudinary en el chat).
