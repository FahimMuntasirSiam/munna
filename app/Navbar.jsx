"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-[#e8e8e8]">
      <div className="max-w-[1200px] mx-auto px-4 flex flex-col items-center justify-center min-h-[64px] py-2">
        {/* Mobile View: Logo + Menu Icon */}
        <div className="w-full flex items-center justify-between sm:justify-center relative h-full">
          {/* Menu icon only on mobile, left aligned */}
          <button className="sm:hidden text-[#1a1a1a] p-2" aria-label="Menu">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          </button>

          {/* Logo - Centered */}
          <Link 
            href="/" 
            className="text-[1.8rem] font-bold text-[#1a1a1a] tracking-[0.05em] font-[family-name:var(--font-playfair)]"
          >
            Renique
          </Link>

          {/* Empty div for mobile spacing balance */}
          <div className="w-10 sm:hidden"></div>
        </div>

        {/* Desktop Navigation Row */}
        <nav className="hidden sm:flex items-center gap-[28px] mt-1">
          {[
            { name: 'Home', href: '/' },
            { name: 'Buy Now', href: '/buy' },
            { name: 'About', href: '/about' },
            { name: 'Features ▾', href: '/features' },
          ].map((link, i, arr) => (
            <div key={link.name} className="flex items-center">
              <Link
                href={link.href}
                className="text-[0.72rem] font-bold text-[#555555] tracking-[0.15em] uppercase hover:text-[#1a1a1a] transition-colors font-[family-name:var(--font-lato)]"
              >
                {link.name}
              </Link>
              {i < arr.length - 1 && (
                <span className="ml-[28px] text-[#555555] text-[0.72rem] select-none">·</span>
              )}
            </div>
          ))}
        </nav>
      </div>
    </header>
  );
}
