import { useMemo, useState, type PropsWithChildren } from 'react';
import { applyPalette, PaletteContext, readPalette, type PaletteId } from './palette';

export function PaletteProvider({ children }: PropsWithChildren) {
  const [theme, setTheme] = useState<PaletteId>(readPalette);

  const value = useMemo(
    () => ({
      theme,
      select: (next: PaletteId) => {
        setTheme(next);
        applyPalette(next);
      },
    }),
    [theme],
  );

  return <PaletteContext.Provider value={value}>{children}</PaletteContext.Provider>;
}
