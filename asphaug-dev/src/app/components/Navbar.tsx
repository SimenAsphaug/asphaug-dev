'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
  { href: '/projects', label: 'Projects' },
  { href: '/blog', label: 'Blog' },
  { href: '/about', label: 'About' },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="mx-auto w-full max-w-6xl px-5 sm:px-8">
      <nav
        aria-label="Main"
        className="flex items-center justify-between gap-4 border-b border-ink py-2 font-mono text-sm"
      >
        <Link
          href="/"
          className="inline-flex min-h-11 items-center font-bold transition-colors hover:text-accent"
        >
          Simen Asphaug
        </Link>
        <ul className="flex gap-4 sm:gap-8">
          {links.map(({ href, label }) => {
            const active = pathname === href || pathname.startsWith(`${href}/`);
            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={active ? 'page' : undefined}
                  className={`inline-flex min-h-11 items-center underline-offset-8 transition-colors hover:text-accent ${
                    active ? 'text-accent underline decoration-2' : ''
                  }`}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
