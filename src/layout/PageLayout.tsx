import { Menu } from 'lucide-react';
import { useEffect, type PropsWithChildren } from 'react';
import { PaletteProvider } from '../theme/PaletteProvider';
import { SiteHeader } from './SiteHeader';

function closeRail() {
  const toggle = document.getElementById('site-rail');
  if (toggle instanceof HTMLInputElement) toggle.checked = false;
}

export function PageLayout({ children }: PropsWithChildren) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      closeRail();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <PaletteProvider>
      <div className="drawer min-w-0 overflow-x-clip lg:drawer-open">
        <input id="site-rail" type="checkbox" className="drawer-toggle" />
        <div className="drawer-content min-h-screen min-w-0 overflow-x-clip">
          <a
            className="btn fixed top-3 left-3 z-50 -translate-y-24 focus:translate-y-0"
            href="#main-content"
          >
            Skip to content
          </a>
          <header className="navbar sticky top-0 z-30 border-b border-base-300 bg-base-200 lg:hidden">
            <div className="navbar-start">
              <label
                htmlFor="site-rail"
                className="btn btn-square drawer-button"
                aria-label="Open menu"
              >
                <Menu size={20} aria-hidden="true" />
              </label>
            </div>
            <div className="navbar-center">
              <a
                href="#top"
                className="text-sm font-semibold tracking-tight"
                aria-label="Omar Azzam home"
              >
                Omar Azzam
              </a>
            </div>
            <div className="navbar-end">
              <span className="size-10" aria-hidden="true" />
            </div>
          </header>
          <main id="main-content" className="min-w-0">
            {children}
          </main>
        </div>
        <div className="drawer-side z-40">
          <label htmlFor="site-rail" aria-label="Close menu" className="drawer-overlay" />
          <SiteHeader onNavigate={closeRail} />
        </div>
      </div>
    </PaletteProvider>
  );
}
