import { createContext, useContext } from 'react';

export const PALETTE_STORAGE_KEY = 'portfolio-palette';

export const PALETTES = [
  {
    id: 'volt',
    label: 'Volt',
    field: '#121418',
    mark: '#7ecbff',
    fieldClass: 'bg-[#121418]',
    markClass: 'bg-[#7ecbff]',
  },
  {
    id: 'ember',
    label: 'Ember',
    field: '#12100e',
    mark: '#ff6a3d',
    fieldClass: 'bg-[#12100e]',
    markClass: 'bg-[#ff6a3d]',
  },
  {
    id: 'gilt',
    label: 'Gilt',
    field: '#14110c',
    mark: '#e2b657',
    fieldClass: 'bg-[#14110c]',
    markClass: 'bg-[#e2b657]',
  },
  {
    id: 'paper',
    label: 'Paper',
    field: '#f3efe6',
    mark: '#1a1814',
    fieldClass: 'bg-[#f3efe6]',
    markClass: 'bg-[#1a1814]',
  },
] as const;

export type PaletteId = (typeof PALETTES)[number]['id'];

function isPaletteId(value: string | undefined): value is PaletteId {
  return PALETTES.some((palette) => palette.id === value);
}

export function readPalette(): PaletteId {
  if (typeof document === 'undefined') return 'volt';
  const fromDom = document.documentElement.dataset.theme;
  if (isPaletteId(fromDom)) return fromDom;
  return 'volt';
}

export interface PaletteContextValue {
  readonly theme: PaletteId;
  readonly select: (next: PaletteId) => void;
}

export const PaletteContext = createContext<PaletteContextValue | null>(null);

export function applyPalette(next: PaletteId) {
  document.documentElement.dataset.theme = next;
  const palette = PALETTES.find((item) => item.id === next);
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', palette?.field ?? '#121418');
  try {
    localStorage.setItem(PALETTE_STORAGE_KEY, next);
  } catch {
    /* Storage can be unavailable in private browsing. The theme still applies. */
  }
}

export function usePalette() {
  const value = useContext(PaletteContext);
  if (!value) throw new Error('usePalette must be used within PaletteProvider');
  return value;
}
