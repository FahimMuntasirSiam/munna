import Link from 'next/link';
import { getPostBySlug } from '@/lib/posts';
import ProgressBar from './ProgressBar';
import ShareButtons from './ShareButtons';

export default async function BlogPost({ params }) {
  // In Next.js 15, params is a Promise
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return (
      <main className="min-h-screen py-16 px-4 sm:px-6 lg:px-8 bg-[#080808]">
        <div className="max-w-[720px] mx-auto text-center mt-20 relative z-10">
          <h1 className="text-3xl font-bold text-white mb-6">Post not found</h1>
          <p className="text-[#94a3b8] mb-8">We couldn&apos;t find the post you were looking for.</p>
          <Link
            href="/"
            className="text-[#4b5563] hover:text-[#00e5ff] font-medium text-[0.85rem] inline-flex items-center transition-colors"
          >
            &larr; Back to Home
          </Link>
        </div>
      </main>
    );
  }

  const cleanContent = post.content ? post.content.replace(/^<h1[^>]*>.*?<\/h1>/i, '').trim() : '';
  
  // Calculate word count for estimated read time
  const wordCount = post.content ? post.content.replace(/<[^>]*>?/gm, '').split(/\s+/).length : 0;
  const readTime = Math.ceil(wordCount / 200) + " min read";

  return (
    <main className="min-h-screen bg-[#080808] relative overflow-hidden">
      <ProgressBar />

      {/* Ambient Glow Blobs */}
      <div 
        className="fixed top-[-100px] left-[-100px] w-[500px] h-[500px] z-0 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #00e5ff0d 0%, transparent 70%)' }}
      />
      <div 
        className="fixed bottom-[-100px] right-[-100px] w-[400px] h-[400px] z-0 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #6366f10d 0%, transparent 70%)' }}
      />

      <article className="relative z-10 max-w-[720px] mx-auto pt-[120px] px-6 pb-[80px]">
        
        {/* Back Link */}
        <div className="mb-12">
          <Link
            href="/"
            className="text-[#4b5563] hover:text-[#00e5ff] font-medium text-[0.85rem] inline-flex items-center transition-colors mb-4"
          >
            &larr; Back
          </Link>
          <div className="h-[1px] w-full bg-[#1a1a1a]"></div>
        </div>

        {/* Article Header */}
        <header className="mb-12">
          <div className="inline-block bg-[#00e5ff10] text-[#00e5ff] border border-[#00e5ff25] text-[0.7rem] uppercase tracking-[0.15em] py-1 px-3.5 rounded-full mb-4">
            Article
          </div>
          <h1 
            className="text-white font-extrabold mb-5 leading-[1.2]"
            style={{ 
              fontSize: 'clamp(2rem, 5vw, 3rem)',
              background: 'linear-gradient(135deg, #ffffff 60%, #a5b4fc 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}
          >
            {post.title}
          </h1>
          
          <div className="flex items-center gap-5 text-[#4b5563] text-[0.85rem] font-medium">
            <time>
              📅 {new Date(post.date).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </time>
            <span className="text-[#2a2a2a]">&middot;</span>
            <span>⏱ {readTime}</span>
          </div>

          <div 
            className="h-[1px] w-full mt-7 mb-7"
            style={{ background: 'linear-gradient(90deg, #00e5ff40, #6366f140, transparent)' }}
          />
        </header>

        {/* Article Content */}
        <div
          className="article-content"
          dangerouslySetInnerHTML={{ __html: cleanContent }}
        />

        <style>{`
          .article-content h1 {
            font-size: 1.8rem; font-weight: 800; color: #f1f5f9;
            margin: 40px 0 16px; line-height: 1.3;
          }
          .article-content h2 {
            font-size: 1.4rem; font-weight: 700; color: #e2e8f0;
            margin: 36px 0 14px; line-height: 1.35;
            padding-bottom: 8px;
            border-bottom: 1px solid #1a1a1a;
          }
          .article-content h3 {
            font-size: 1.15rem; font-weight: 600; color: #cbd5e1;
            margin: 28px 0 12px;
          }
          .article-content p {
            font-size: 1.05rem; line-height: 1.9; color: #94a3b8;
            margin-bottom: 20px;
          }
          .article-content strong { color: #e2e8f0; font-weight: 700; }
          .article-content em { color: #a5b4fc; font-style: italic; }
          .article-content a {
            color: #00e5ff; text-decoration: none;
            border-bottom: 1px solid #00e5ff40;
            transition: border-color 0.2s;
          }
          .article-content a:hover { border-bottom-color: #00e5ff; }
          .article-content ul, .article-content ol {
            padding-left: 28px; margin-bottom: 20px; color: #94a3b8; line-height: 1.9;
          }
          .article-content li { margin-bottom: 6px; }
          .article-content ul li::marker { color: #00e5ff; }
          .article-content ol li::marker { color: #00e5ff; font-weight: 700; }
          .article-content blockquote {
            border-left: 3px solid #00e5ff;
            margin: 32px 0;
            padding: 20px 28px;
            background: linear-gradient(135deg, #00e5ff08, transparent);
            border-radius: 0 12px 12px 0;
            color: #64748b;
            font-style: italic;
            font-size: 1.1rem;
            line-height: 1.7;
          }
          .article-content code {
            background: #1a1a1a; color: #00e5ff;
            padding: 2px 8px; border-radius: 6px;
            font-family: 'Courier New', monospace; font-size: 0.9em;
            border: 1px solid #2a2a2a;
          }
          .article-content pre {
            background: #111111; border: 1px solid #1f1f1f;
            border-radius: 12px; padding: 28px;
            overflow-x: auto; margin: 28px 0;
            box-shadow: inset 0 2px 8px rgba(0,0,0,0.4);
          }
          .article-content pre code {
            background: none; border: none; color: #e2e8f0;
            padding: 0; font-size: 0.9rem; line-height: 1.7;
          }
          .article-content table {
            width: 100%; border-collapse: collapse;
            margin: 28px 0; border-radius: 10px; overflow: hidden;
            border: 1px solid #1f1f1f;
          }
          .article-content th {
            background: #141414; color: #e2e8f0;
            font-weight: 600; padding: 12px 16px;
            text-align: left; font-size: 0.85rem;
            letter-spacing: 0.05em; text-transform: uppercase;
            border-bottom: 1px solid #00e5ff30;
          }
          .article-content td {
            padding: 12px 16px; color: #94a3b8;
            border-bottom: 1px solid #1a1a1a; font-size: 0.95rem;
          }
          .article-content tr:last-child td { border-bottom: none; }
          .article-content tr:hover td { background: #0d0d0d; }
          .article-content img {
            max-width: 100%; border-radius: 12px;
            margin: 28px 0; border: 1px solid #1f1f1f;
            box-shadow: 0 8px 32px rgba(0,0,0,0.4);
          }
          .article-content hr {
            border: none; height: 1px;
            background: linear-gradient(90deg, transparent, #1f2937, transparent);
            margin: 40px 0;
          }
        `}</style>

        {/* Article Footer */}
        <div 
          className="h-[1px] w-full mt-16 mb-8"
          style={{ background: 'linear-gradient(90deg, #00e5ff40, #6366f140, transparent)' }}
        />
        
        <div className="mb-16">
          <ShareButtons title={post.title} />
        </div>

        <div className="pt-2">
          <Link
            href="/"
            className="text-[#4b5563] hover:text-[#00e5ff] font-medium text-[0.85rem] inline-flex items-center transition-colors mb-4"
          >
            &larr; Back to all posts
          </Link>
          <div className="h-[1px] w-full bg-[#1a1a1a]"></div>
        </div>

      </article>
    </main>
  );
}
