import Link from 'next/link';
import { getAllPosts } from '@/lib/posts';
import HeroSlider from './HeroSlider';

export default function Home() {
  const posts = getAllPosts();

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Slider Section */}
      <HeroSlider />


      {/* Top Categories Section */}
      <section className="bg-white py-[48px] px-6 border-t border-[#f0f0f0]">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="text-center font-[family-name:var(--font-playfair)] text-[1.3rem] text-[#1a1a1a] mb-8 font-bold">
            Top Categories
          </h2>
          
          <div className="flex flex-wrap justify-center gap-4 max-w-[1000px] mx-auto">
            {[
              { name: 'Travel', emoji: '✈️', color: '#f0d9c8' },
              { name: 'Adventure', emoji: '🏔️', color: '#d4e8df' },
              { name: 'Life Reflections', emoji: '💭', color: '#ddd6f3' },
              { name: 'Technology', emoji: '💻', color: '#c8dff0' },
              { name: 'Food', emoji: '🍽️', color: '#f5e6c8' },
              { name: 'Movie Review', emoji: '🎬', color: '#f0c8c8' },
              { name: 'Book Reviews', emoji: '📚', color: '#d6f0c8' },
              { name: 'Relationships', emoji: '💕', color: '#f0c8e8' },
            ].map((cat) => (
              <div 
                key={cat.name}
                className="flex items-center gap-[10px] p-[6px] pr-4 border-[1.5px] border-[#e8e8e8] rounded-[50px] cursor-pointer hover:border-[#c9a98a] hover:bg-[#faf8f5] transition-all group"
              >
                <div 
                  className="w-10 h-10 rounded-full flex items-center justify-center text-sm"
                  style={{ backgroundColor: cat.color }}
                >
                  {cat.emoji}
                </div>
                <span className="font-[family-name:var(--font-lato)] text-[0.82rem] font-bold text-[#333] tracking-[0.03em]">
                  {cat.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Post List Section */}
      <section id="blog" className="bg-white py-[40px] px-6">
        <div className="max-w-[720px] mx-auto pb-20">
          {posts.length === 0 ? (
            <div className="py-20 text-center border-2 border-dashed border-[#f0f0f0] rounded-lg">
              <p className="text-[#888] font-[family-name:var(--font-lato)]">No posts found yet.</p>
            </div>
          ) : (
            posts.map((post, index) => {
              const gradients = [
                'linear-gradient(135deg, #e8d5c4, #c9b09a)',
                'linear-gradient(135deg, #d4e8df, #a8c5b5)',
                'linear-gradient(135deg, #f5e6d3, #e8c9a0)',
                'linear-gradient(135deg, #ddd6f3, #b8aee8)',
                'linear-gradient(135deg, #f0dede, #e8b0b0)',
                'linear-gradient(135deg, #d6ecd6, #a8d4a8)',
              ];
              const bgGradient = gradients[index % gradients.length];

              return (
                <div key={post.slug}>
                  {/* Post Item */}
                  <article className="flex flex-col sm:flex-row items-center gap-8 group">
                    {/* Thumbnail */}
                    <Link 
                      href={`/blog/${post.slug}`}
                      className="w-full sm:w-[320px] h-[320px] flex-shrink-0 overflow-hidden shadow-sm transition-transform duration-300 group-hover:scale-[1.03]"
                      style={{ background: bgGradient }}
                    >
                      <div className="w-full h-full flex items-center justify-center text-3xl opacity-20">
                        📝
                      </div>
                    </Link>

                    {/* Content */}
                    <div className="flex flex-col flex-grow items-center text-center px-4">
                      <time className="font-[family-name:var(--font-lato)] text-[0.72rem] text-[#999] tracking-[0.08em] italic mb-3">
                        {new Date(post.date).toLocaleDateString('en-US', {
                          weekday: 'long',
                          month: 'long',
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </time>
                      
                      <Link href={`/blog/${post.slug}`}>
                        <h3 className="font-[family-name:var(--font-playfair)] text-[1.6rem] font-bold text-[#1a1a1a] leading-[1.35] mb-4 hover:text-[#c9a98a] transition-colors cursor-pointer max-w-[400px]">
                          {post.title}
                        </h3>
                      </Link>

                      <p className="font-[family-name:var(--font-lato)] text-[0.88rem] text-[#777] leading-[1.7] line-clamp-3 mb-6 max-w-[360px]">
                        {post.content.replace(/<[^>]*>?/gm, '').substring(0, 160)}...
                      </p>

                      <div>
                        <Link 
                          href={`/blog/${post.slug}`}
                          className="inline-block bg-[#e8d5c4] hover:bg-[#d4b89a] text-[#1a1a1a] text-[0.65rem] font-bold tracking-[0.15em] uppercase px-[24px] py-[10px] rounded-[2px] transition-colors"
                        >
                          READ MORE
                        </Link>
                      </div>
                    </div>
                  </article>

                  {/* Divider */}
                  {index < posts.length - 1 && (
                    <div className="h-[1px] bg-[#f0f0f0] my-[28px]" />
                  )}

                  {/* Newsletter Band after every 3 posts */}
                  {(index + 1) % 3 === 0 && (
                    <div className="relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] w-screen bg-[#f5ede4] py-10 px-6 my-10 text-center">
                      <div className="max-w-[720px] mx-auto">
                        <h4 className="font-[family-name:var(--font-playfair)] text-[1.3rem] text-[#1a1a1a] mb-1 font-bold">
                          Join our little family
                        </h4>
                        <p className="font-[family-name:var(--font-lato)] text-[0.82rem] text-[#888] mb-6">
                          Subscribe to our mailing list and receive latest updates
                        </p>
                        
                        <div className="flex flex-col sm:flex-row gap-4 max-w-[700px] mx-auto overflow-hidden px-4">
                          <input 
                            type="text" 
                            placeholder="YOUR NAME" 
                            className="flex-1 h-[42px] bg-transparent border border-[#d4b89a] px-4 font-[family-name:var(--font-lato)] text-[0.78rem] tracking-[0.1em] text-[#555] outline-none placeholder:text-[#888]"
                          />
                          <input 
                            type="email" 
                            placeholder="EMAIL ADDRESS" 
                            className="flex-1 h-[42px] bg-transparent border border-[#d4b89a] px-4 font-[family-name:var(--font-lato)] text-[0.78rem] tracking-[0.1em] text-[#555] outline-none placeholder:text-[#888]"
                          />
                          <button className="h-[42px] bg-transparent border border-[#d4b89a] hover:bg-[#d4b89a] hover:text-white text-[#1a1a1a] font-bold text-[0.75rem] tracking-[0.15em] px-[32px] transition-colors">
                            SUBMIT
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </section>

    </main>
  )
}

