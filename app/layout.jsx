import { Inter } from 'next/font/google'
import Navbar from './Navbar'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'], 
  weight: ['400', '500', '600', '700', '800'] 
})

export const metadata = {
  title: 'Tawhid Alahi - Portfolio & Blog',
  description: 'Welcome to my personal portfolio and blog.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <style>{`
          @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(24px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes hexPulse {
            0%, 100% { opacity: 0.15; transform: scale(1); }
            50% { opacity: 0.25; transform: scale(1.03); }
          }
          @keyframes blink {
            0%, 100% { opacity: 1; }
            50% { opacity: 0; }
          }
          .blinking-cursor::after {
            content: "|";
            animation: blink 1s step-end infinite;
            color: #00e5ff;
            margin-left: 2px;
            font-weight: 400;
          }
        `}</style>
      </head>
      <body className={`${inter.className} bg-[#0a0a0a] text-white flex flex-col min-h-screen relative`}>
        {/* Radial glow background applied to entire homepage */}
        <div 
          className="fixed inset-0 z-[-1] pointer-events-none" 
          style={{ background: 'radial-gradient(ellipse at 20% 50%, #00e5ff12 0%, transparent 60%)' }}
        />
        
        {/* Navbar */}
        <Navbar />

        {/* Main Content with Transition */}
        <div style={{ animation: 'fadeInUp 0.4s ease forwards' }} className="flex-grow flex flex-col">
          {children}
        </div>

        {/* Footer */}
        <footer className="bg-[#0f0f0f] border-t border-[#1f2937] py-[60px] text-center mt-auto">
          <div className="max-w-[1200px] mx-auto px-4">
            <h2 className="text-2xl font-bold text-white mb-2">
              Tawhid Alahi<span className="text-[#00e5ff]">&middot;</span>
            </h2>
            <p className="text-[#94a3b8] mb-8 font-medium">Writing that makes an impact.</p>
            
            <div className="flex items-center justify-center gap-[12px] mb-8">
              <a 
                href="#" 
                className="w-[42px] h-[42px] rounded-full border-[1.5px] border-[#00e5ff40] flex items-center justify-center text-[#00e5ff] hover:bg-[#00e5ff] hover:text-white hover:scale-110 transition-all duration-300"
                aria-label="Twitter"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"></path></svg>
              </a>
              <a 
                href="#" 
                className="w-[42px] h-[42px] rounded-full border-[1.5px] border-[#00e5ff40] flex items-center justify-center text-[#00e5ff] hover:bg-[#00e5ff] hover:text-white hover:scale-110 transition-all duration-300"
                aria-label="LinkedIn"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"></path><circle cx="4" cy="4" r="2"></circle></svg>
              </a>
            </div>
            
            <p className="text-[#4b5563] text-sm">&copy; 2025 Tawhid Alahi. All rights reserved.</p>
          </div>
        </footer>
      </body>
    </html>
  )
}
