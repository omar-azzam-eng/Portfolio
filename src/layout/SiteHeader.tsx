import { NAVIGATION_ITEMS } from '../constants/navigation';
import { useActiveSection } from '../hooks/useActiveSection';
import { PaletteSwitch } from './PaletteSwitch';

interface SiteHeaderProps {
  readonly onNavigate: () => void;
}

export function SiteHeader({ onNavigate }: SiteHeaderProps) {
  const activeSection = useActiveSection();

  return (
    <aside className="flex min-h-full w-72 flex-col bg-base-200 text-base-content">
      <a className="px-5 pt-7" href="#top" onClick={onNavigate}>
        <span className="block text-sm font-semibold tracking-tight">Omar Azzam</span>
        <span className="mt-1 block font-mono text-[0.62rem] tracking-[0.14em] text-base-content/70">
          FULL-STACK
        </span>
      </a>

      <nav className="mt-8 px-3" aria-label="Primary navigation">
        <ul className="menu menu-lg w-full p-0">
          {NAVIGATION_ITEMS.map((item, index) => {
            const sectionId = item.href.replace('#', '');
            const isActive = sectionId === activeSection;
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={isActive ? 'menu-active' : undefined}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={onNavigate}
                >
                  <span className="font-mono text-xs text-primary">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="mt-auto">
        <PaletteSwitch name="palette-rail" />
      </div>
    </aside>
  );
}
