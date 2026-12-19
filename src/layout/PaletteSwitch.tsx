import { PALETTES, usePalette } from '../theme/palette';

interface PaletteSwitchProps {
  readonly name: string;
}

export function PaletteSwitch({ name }: PaletteSwitchProps) {
  const { theme, select } = usePalette();

  return (
    <fieldset className="border-t border-base-300 px-5 py-5">
      <legend className="font-mono text-[0.65rem] tracking-[0.16em] uppercase">Color pair</legend>
      <div className="mt-3 flex flex-col gap-2" role="presentation">
        {PALETTES.map((palette) => (
          <label key={palette.id} className="flex cursor-pointer items-center gap-3">
            <input
              type="radio"
              name={name}
              value={palette.id}
              className="theme-controller peer sr-only"
              checked={theme === palette.id}
              onChange={() => select(palette.id)}
              aria-label={palette.label}
            />
            <span
              aria-hidden="true"
              className="flex h-8 w-8 shrink-0 overflow-hidden border border-base-content/25 peer-checked:outline-2 peer-checked:outline-offset-2 peer-checked:outline-primary peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-primary"
            >
              <span className={`h-full w-1/2 ${palette.fieldClass}`} />
              <span className={`h-full w-1/2 ${palette.markClass}`} />
            </span>
            <span className="text-sm">{palette.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
