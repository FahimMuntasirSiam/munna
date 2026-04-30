import Link from 'next/link';
import { getPostBySlug } from '@/lib/posts';
import ProgressBar from './ProgressBar';

export default async function BlogPost({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return (
      <main className="min-h-screen py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-[720px] mx-auto text-center mt-20 relative z-10">
          <h1 className="text-3xl font-bold text-[#1a1a1a] mb-6 font-[family-name:var(--font-playfair)]">Post not found</h1>
          <p className="text-[#555555] mb-8">We couldn&apos;t find the post you were looking for.</p>
          <Link
            href="/"
            className="text-[#1a1a1a] font-bold border-b border-[#1a1a1a] hover:opacity-70 transition-opacity"
          >
            &larr; Back to Home
          </Link>
        </div>
      </main>
    );
  }

  const cleanContent = post.content ? post.content.replace(/^<h1[^>]*>.*?<\/h1>/i, '').trim() : '';
  const wordCount = post.content ? post.content.replace(/<[^>]*>?/gm, '').split(/\s+/).length : 0;
  const readTime = Math.ceil(wordCount / 200) + " min read";

  return (
    <main className="min-h-screen bg-white relative">
      <ProgressBar />

      <article className="max-w-[680px] mx-auto pt-[100px] px-6 pb-[80px]">
        {/* Back Link */}
        <div className="mb-10">
          <Link
            href="/"
            className="text-[#999] hover:text-[#c9a98a] font-medium text-[0.8rem] tracking-[0.05em] inline-flex items-center transition-colors"
          >
            &larr; Back to Home
          </Link>
        </div>

        {/* Article Header */}
        <header className="mb-10">
          <span className="inline-block bg-[#f5ede4] text-[#c9a98a] border border-[#e8d0bb] text-[0.7rem] uppercase tracking-[0.12em] py-1 px-[14px] rounded-[2px] mb-6 font-bold font-[family-name:var(--font-lato)]">
            Article
          </span>
          
          <h1 className="text-[#1a1a1a] font-extrabold mb-4 leading-[1.25] font-[family-name:var(--font-playfair)] text-[clamp(1.8rem,4vw,2.6rem)]">
            {post.title}
          </h1>
          
          <div className="flex items-center gap-4 text-[#aaa] text-[0.78rem] font-medium font-[family-name:var(--font-lato)] italic">
            <time>
              {new Date(post.date).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </time>
            <span>·</span>
            <span>{readTime}</span>
          </div>

          <div className="h-[1px] w-full bg-[#f0f0f0] mt-6" />
        </header>

        {/* Article Content */}
        <div
          className="article-content"
          dangerouslySetInnerHTML={{ __html: cleanContent }}
        />

        {/* Article Footer */}
        <footer className="mt-16 pt-8 border-t border-[#f0f0f0]">
          <div className="flex items-center gap-4 mb-10">
            <span className="text-[#aaa] text-[0.72rem] font-bold uppercase tracking-[0.1em] font-[family-name:var(--font-lato)]">Share:</span>
            <div className="flex gap-2">
              <button className="border border-[#e8e8e8] text-[#888] hover:border-[#c9a98a] hover:text-[#c9a98a] rounded-[2px] px-[18px] py-[6px] text-[0.72rem] tracking-[0.1em] uppercase font-bold transition-all">
                Twitter
              </button>
              <button className="border border-[#e8e8e8] text-[#888] hover:border-[#c9a98a] hover:text-[#c9a98a] rounded-[2px] px-[18px] py-[6px] text-[0.72rem] tracking-[0.1em] uppercase font-bold transition-all">
                Copy Link
              </button>
            </div>
          </div>

          <div>
            <Link
              href="/"
              className="text-[#c9a98a] font-bold text-[0.82rem] hover:underline transition-all"
            >
              &larr; Back to all posts
            </Link>
          </div>
        </footer>
      </article>
    </main>
  );
}
