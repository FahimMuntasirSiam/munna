"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-[#e8e8e8]">
      {/* Top Bar */}
      <div className="w-full flex items-center justify-between px-6 py-2 border-b border-[#f0f0f0] max-w-[1200px] mx-auto hidden sm:flex">
        <div className="flex items-center gap-4 text-[#888]">
          <svg className="w-3.5 h-3.5 hover:text-[#c9a98a] cursor-pointer transition-colors" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
          <svg className="w-3.5 h-3.5 hover:text-[#c9a98a] cursor-pointer transition-colors" fill="currentColor" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>
          <svg className="w-3.5 h-3.5 hover:text-[#c9a98a] cursor-pointer transition-colors" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
        </div>
        <div className="flex items-center">
          <input type="text" className="border-b border-[#ccc] outline-none text-[0.7rem] w-[80px] font-[family-name:var(--font-lato)] bg-transparent focus:w-[120px] transition-all" />
          <svg className="w-3.5 h-3.5 text-[#555] ml-2 cursor-pointer" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-4 flex flex-col items-center justify-center py-6 sm:py-8">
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
            className="text-[2.2rem] font-bold text-[#1a1a1a] tracking-[0.05em] font-[family-name:var(--font-playfair)]"
          >
            Renique
          </Link>

          {/* Empty div for mobile spacing balance */}
          <div className="w-10 sm:hidden"></div>
        </div>

        {/* Desktop Navigation Row */}
        <nav className="hidden sm:flex items-center gap-[40px] mt-6">
          {[
            { name: 'Home', href: '/' },
            { name: 'About', href: '/about' },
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
