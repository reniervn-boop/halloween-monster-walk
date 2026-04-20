'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const links = [
  { href: '/', label: '🎃 Home' },
  { href: '/map', label: '🗺️ Monster Map' },
  { href: '/monsters', label: '📖 Monster Index' },
  { href: '/admin', label: '🔑 Admin' },
];

export default function Navigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-halloween-black/90 backdrop-blur border-b border-halloween-orange/30">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16">
        <Link href="/" className="font-creepster text-2xl text-halloween-orange hover:text-halloween-orange-light transition-colors">
          👻 Monster Walk
        </Link>

        {/* Desktop */}
        <ul className="hidden md:flex gap-6">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={`text-sm font-medium transition-colors hover:text-halloween-orange ${
                  pathname === l.href
                    ? 'text-halloween-orange border-b-2 border-halloween-orange pb-0.5'
                    : 'text-gray-300'
                }`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-gray-300 hover:text-halloween-orange"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <ul className="md:hidden bg-halloween-card border-t border-halloween-orange/20 px-4 pb-4 flex flex-col gap-3 pt-3">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                onClick={() => setOpen(false)}
                className={`block text-sm font-medium transition-colors hover:text-halloween-orange ${
                  pathname === l.href ? 'text-halloween-orange' : 'text-gray-300'
                }`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
