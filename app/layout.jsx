import { Playfair_Display, Lato } from 'next/font/google'
import Link from 'next/link'
import Navbar from './Navbar'
import './globals.css'

const playfair = Playfair_Display({ 
  subsets: ['latin'], 
  weight: ['400', '700', '900'],
  variable: '--font-playfair',
})

const lato = Lato({ 
  subsets: ['latin'], 
  weight: ['300', '400', '700'],
  variable: '--font-lato',
})

export const metadata = {
  title: 'Renique',
  description: 'Welcome to Renique.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${playfair.variable} ${lato.variable} scroll-smooth`}>
      <body className={`${lato.className} bg-white text-[#2d2d2d] flex flex-col min-h-screen relative`}>
        {/* Navbar */}
        <Navbar />

        {/* Main Content */}
        <main className="flex-grow flex flex-col">
          {children}
        </main>

        {/* Footer */}
        <footer className="mt-auto">
          <div className="max-w-[1200px] mx-auto px-6 flex justify-end mb-4">
            <Link href="/blog" className="font-[family-name:var(--font-playfair)] text-[#a8a8a8] text-[0.9rem] italic hover:text-[#c9a98a] transition-colors">
              Previous Posts &gt;
            </Link>
          </div>
          {/* Photo Grid Row */}
          <div className="flex w-full overflow-hidden">
            {[
              '#e8d5c4', '#d4e8df', '#f5e6d3', 
              '#ddd6f3', '#f0dede', '#d6ecd6'
            ].map((color, i) => (
              <div 
                key={i} 
                className="flex-1 h-[140px] relative group cursor-pointer"
                style={{ background: color }}
              >
                <div className="absolute inset-0 bg-[#c9a98a]/35 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-white text-[1.5rem] font-light">+</span>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Section */}
          <div className="bg-white border-t border-[#ececec] py-[32px] px-6 text-center">
            <nav className="flex flex-wrap justify-center items-center gap-5 mb-4">
              {[
                { name: 'Home', href: '/' },
                { name: 'About', href: '/about' },
                { name: 'Blog', href: '/blog' },
                { name: 'Shop', href: '/shop' },
                { name: 'Contact', href: '/contact' }
              ].map((link, i, arr) => (
                <div key={link.name} className="flex items-center gap-5">
                  <Link 
                    href={link.href}
                    className="font-[family-name:var(--font-lato)] text-[0.72rem] font-bold tracking-[0.15em] uppercase text-[#555] hover:text-[#1a1a1a] transition-colors"
                  >
                    {link.name}
                  </Link>
                  {i < arr.length - 1 && (
                    <span className="text-[#c9a98a] text-[0.72rem]">·</span>
                  )}
                </div>
              ))}
            </nav>
            <p className="font-[family-name:var(--font-lato)] text-[0.72rem] text-[#aaa] mt-3">
              &copy; 2025 Renique. All Rights Reserved. Made with ❤️
            </p>
          </div>
        </footer>
      </body>
    </html>
  )
}


