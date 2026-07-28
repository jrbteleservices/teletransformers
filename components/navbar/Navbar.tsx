'use client';
import React from 'react';
import Link from 'next/link';
import { NAVIGATION } from '../../constants/navigation';
import { useTheme } from '../ui/ThemeProvider';

export default function Navbar() {
  const { theme, setTheme } = useTheme();

  return (
    <header className="py-4 bg-surface z-40">
      <div className="container flex items-center justify-between">
        <Link href="/" className="font-semibold text-lg">
          TeleTransformers
        </Link>
        <nav aria-label="Primary" className="hidden md:flex gap-6 items-center">
          {NAVIGATION.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm text-muted hover:text-white">
              {item.label}
            </Link>
          ))}
          <button
            aria-label="Toggle theme"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="ml-4 px-3 py-1 rounded-md bg-gradient-to-r from-primary to-secondary text-black"
          >
            {theme === 'dark' ? 'Light' : 'Dark'}
          </button>
        </nav>
        <div className="md:hidden">
          {/* Mobile menu placeholder: will be implemented in Sprint 3 */}
          <button aria-label="Open menu" className="p-2 bg-white/5 rounded-md">
            ☰
          </button>
        </div>
      </div>
    </header>
  );
}
