import Link from 'next/link';
import { getAllPosts } from '@/lib/posts';

export default function Home() {
  const posts = getAllPosts();

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="w-full min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-20">
        <div className="max-w-[1200px] w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text Content */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1">
            <p className="text-white text-[1.2rem] font-normal mb-2">Hello, It&apos;s Me</p>
            <h1 className="text-white text-[3.8rem] font-extrabold leading-[1.1] mb-4">
              Tawhid Alahi
            </h1>
            <h2 className="text-[1.5rem] font-medium text-white mb-6 flex flex-wrap items-center justify-center lg:justify-start">
              And I&apos;m a <span className="text-[#00e5ff] font-bold ml-2 blinking-cursor">Content Writer</span>
            </h2>
            <p className="text-[#94a3b8] max-w-[440px] text-[0.95rem] leading-[1.8] mb-8">
              Crafting content that connects brands with their audience. 
              Words are my superpower.
            </p>
            
            {/* Social Icons */}
            <div className="flex items-center gap-[12px] mb-10">
              <a href="#" className="w-[42px] h-[42px] rounded-full border-[1.5px] border-[#00e5ff40] flex items-center justify-center text-[#00e5ff] hover:bg-[#00e5ff] hover:text-white hover:scale-110 transition-all duration-300">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"></path></svg>
              </a>
              <a href="#" className="w-[42px] h-[42px] rounded-full border-[1.5px] border-[#00e5ff40] flex items-center justify-center text-[#00e5ff] hover:bg-[#00e5ff] hover:text-white hover:scale-110 transition-all duration-300">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"></path></svg>
              </a>
              <a href="#" className="w-[42px] h-[42px] rounded-full border-[1.5px] border-[#00e5ff40] flex items-center justify-center text-[#00e5ff] hover:bg-[#00e5ff] hover:text-white hover:scale-110 transition-all duration-300">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
              <a href="#" className="w-[42px] h-[42px] rounded-full border-[1.5px] border-[#00e5ff40] flex items-center justify-center text-[#00e5ff] hover:bg-[#00e5ff] hover:text-white hover:scale-110 transition-all duration-300">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"></path><circle cx="4" cy="4" r="2"></circle></svg>
              </a>
            </div>

            {/* CTA Button */}
            <a 
              href="#portfolio" 
              className="inline-block bg-transparent border-2 border-[#00e5ff] text-white font-bold px-[32px] py-[12px] rounded-full hover:bg-[#00e5ff] hover:text-[#0a0a0a] transition-all duration-300 hover:shadow-[0_0_20px_#00e5ff60]"
            >
              Download CV
            </a>
          </div>

          {/* Right Column: Hexagon Profile Image */}
          <div className="flex justify-center lg:justify-end items-center relative order-1 lg:order-2 mt-8 lg:mt-0">
            
            <div className="relative w-[220px] h-[250px] lg:w-[320px] lg:h-[360px] flex items-center justify-center">
              
              {/* Outer glow ring */}
              <div 
                className="absolute bg-[#00e5ff] opacity-[0.07]"
                style={{
                  width: 'calc(100% + 40px)',
                  height: 'calc(100% + 40px)',
                  clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
                  animation: 'hexPulse 3s infinite'
                }}
              ></div>

              {/* Inner glow ring */}
              <div 
                className="absolute bg-[#00e5ff] opacity-[0.15]"
                style={{
                  width: 'calc(100% + 20px)',
                  height: 'calc(100% + 20px)',
                  clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
                }}
              ></div>

              {/* Hexagon Image Container */}
              <div 
                className="absolute w-full h-full bg-gradient-to-br from-gray-800 to-[#0a0a0a] flex items-center justify-center z-10 overflow-hidden"
                style={{
                  clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)'
                }}
              >
                <img 
                  src="/munna.png" 
                  alt="Tawhid Alahi" 
                  className="w-full h-full object-cover" 
                />
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* Latest Posts Section (Netflix Style) */}
      <section id="blog" className="pt-[80px] pb-[100px] px-4 sm:px-6 lg:px-8 bg-[#0d0d0d]">
        <div className="max-w-6xl mx-auto">
          
          {/* Section Header */}
          <div className="text-center mb-12 flex flex-col items-center">
            <span className="text-[#00e5ff] text-[0.75rem] uppercase tracking-[0.2em] font-bold block mb-2">
              Latest Posts
            </span>
            <h2 className="text-white text-[2.5rem] font-bold">
              Featured Articles
            </h2>
            <div className="w-[60px] h-[4px] bg-[#00e5ff] mt-[12px] mb-[48px]"></div>
          </div>
          
          {posts.length === 0 ? (
            <div className="py-16 flex flex-col items-center justify-center bg-[#141414] rounded-[12px] border-2 border-dashed border-[#1f2937] max-w-2xl mx-auto">
              <div className="text-[4rem] mb-4">📝</div>
              <h3 className="text-2xl font-bold text-white mb-2">No articles yet</h3>
              <p className="text-[#94a3b8] mb-6 text-lg">Your featured articles will appear here.</p>
              <Link href="/admin" className="text-[#00e5ff] font-semibold hover:underline inline-flex items-center text-lg">
                &rarr; Write your first post
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[24px]">
              {posts.map((post, index) => {
                const bgGradient = [
                  'linear-gradient(135deg, #1a1a2e, #6366f1)',
                  'linear-gradient(135deg, #0d1b2a, #00e5ff)',
                  'linear-gradient(135deg, #1a0a0a, #e11d48)'
                ][index % 3];

                return (
                  <Link 
                    href={`/blog/${post.slug}`}
                    key={post.slug} 
                    className="group bg-[#141414] rounded-[12px] border border-[#1f1f1f] overflow-hidden flex flex-col cursor-pointer transition-all duration-300 hover:-translate-y-[8px] hover:scale-[1.02] hover:shadow-[0_20px_60px_rgba(0,229,255,0.12)] hover:border-[#00e5ff30]"
                    style={{
                      opacity: 0,
                      animation: 'fadeInUp 0.6s ease forwards',
                      animationDelay: `${(index * 0.1) + 0.1}s`
                    }}
                  >
                    {/* Top Poster Area */}
                    <div 
                      className="relative h-[200px] w-full flex items-center justify-center overflow-hidden"
                      style={{ background: bgGradient }}
                    >
                      {/* Faded Emoji Motif */}
                      <span className="text-[64px] opacity-30 select-none">📝</span>
                      
                      {/* Badge Pill */}
                      <div className="absolute top-4 left-4 bg-[#00e5ff] text-[#0a0a0a] font-bold text-[0.65rem] px-[10px] py-[3px] rounded-full">
                        NEW
                      </div>

                      {/* Hover Overlay (Play Button Style) */}
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-10">
                        <div className="w-[60px] h-[60px] bg-white rounded-full flex items-center justify-center shadow-lg">
                          <span className="text-[#0a0a0a] font-bold text-xs whitespace-nowrap ml-1">&#9654; Read</span>
                        </div>
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="p-[20px] flex flex-col flex-grow">
                      <div>
                        <span className="bg-[#00e5ff15] text-[#00e5ff] text-[0.7rem] font-bold px-[10px] py-[3px] rounded-full inline-block">
                          Writing
                        </span>
                      </div>

                      <h3 
                        className="text-white font-bold text-[1.05rem] leading-[1.4] mt-[10px]" 
                        style={{ display: '-webkit-box', overflow: 'hidden', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}
                      >
                        {post.title}
                      </h3>

                      <p 
                        className="text-[#6b7280] text-[0.85rem] mt-[8px] flex-grow" 
                        style={{ display: '-webkit-box', overflow: 'hidden', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}
                      >
                        {post.content}
                      </p>

                      <div className="flex items-center justify-between mt-[16px] pt-[12px] border-t border-[#1f1f1f]">
                        <span className="text-[#4b5563] text-xs flex items-center font-medium">
                          <span className="mr-1.5 text-sm">📅</span>
                          {new Date(post.date).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric'
                          })}
                        </span>
                        <span className="text-[#00e5ff] text-[0.85rem] font-bold">
                          Read &rarr;
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </main>
  )
}
