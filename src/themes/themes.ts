/**
 * Registro de temas. Los colores reales viven en src/index.css bajo
 * [data-theme="<id>"]; aquí solo se declara la lista para el selector.
 */
export interface ThemeDefinition {
  id: string;
  nombre: string;
  /** Colores de la muestra en el selector (degradé). */
  swatch: [string, string];
}

export const THEMES: ThemeDefinition[] = [
  { id: 'indigo', nombre: 'Índigo', swatch: ['#2e1065', '#a855f7'] },
  { id: 'medianoche', nombre: 'Medianoche', swatch: ['#09090b', '#8b5cf6'] },
  { id: 'claro', nombre: 'Claro', swatch: ['#ede9fe', '#7c3aed'] },
];

export const DEFAULT_THEME = 'indigo';
