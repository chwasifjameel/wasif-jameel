import Link from 'next/link';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { site } from '../content/site';
import { Container } from './ui';

function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const [dark, setDark] = useState(false);
  useEffect(() => {
    setDark(document.documentElement.classList.contains('dark'));
    setMounted(true);
  }, []);
  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light');
    } catch (e) {
      /* storage unavailable */
    }
  };
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
      className="flex h-9 w-9 items-center justify-center rounded-lg border border-line text-muted hover:text-fg">
      <span aria-hidden="true">{mounted ? (dark ? '☀' : '☾') : '☾'}</span>
    </button>
  );
}

export default function Header() {
  const { asPath } = useRouter();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [asPath]);
  const isActive = (href: string) =>
    asPath === href || asPath.startsWith(href + '/');

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" className="text-lg font-semibold tracking-tight">
          {site.name}
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
          {site.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? 'page' : undefined}
              className={`text-[15px] hover:text-accent ${
                isActive(item.href) ? 'text-accent' : 'text-muted'
              }`}>
              {item.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="rounded-lg bg-accent px-4 py-2 text-[15px] font-medium text-accent-fg hover:opacity-90">
            Contact
          </Link>
          <ThemeToggle />
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(!open)}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-line">
            <span aria-hidden="true">{open ? '✕' : '☰'}</span>
          </button>
        </div>
      </Container>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="border-t border-line bg-bg md:hidden">
          <Container className="flex flex-col py-3">
            {[...site.nav, { label: 'Contact', href: '/contact' }].map(
              (item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="py-3 text-base text-fg">
                  {item.label}
                </Link>
              )
            )}
          </Container>
        </nav>
      )}
    </header>
  );
}
