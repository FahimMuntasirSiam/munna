"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import RichTextEditor from '@/components/RichTextEditor';

export default function AdminClient({ posts }) {
  const router = useRouter();

  // Login state
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Form state
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === 'admin123') {
      setIsAuthenticated(true);
      setLoginError('');
    } else {
      setLoginError('Incorrect password');
    }
  };

  const handlePublish = async (e) => {
    e.preventDefault();
    setFormError('');
    setSuccessMsg('');

    // Extract plain text to ensure they didn't just submit empty formatting
    const plainText = content.replace(/<[^>]*>?/gm, '').trim();

    if (!title.trim() || !slug.trim() || !plainText) {
      setFormError('Please fill in all fields');
      return;
    }

    if (slug.includes(' ')) {
      setFormError('Slug cannot have spaces');
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, slug, content }),
      });

      const data = await res.json();

      if (!res.ok || data.error) {
        setFormError(data.error || 'Something went wrong');
      } else if (data.success) {
        setSuccessMsg('Post published successfully!');
        setTitle('');
        setSlug('');
        setContent('');
        router.refresh();
      }
    } catch (err) {
      setFormError('Failed to publish post. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <main className="min-h-screen py-20 px-4 sm:px-6 flex items-center justify-center bg-[#0a0a0a]">
        <div className="bg-[#141414] p-8 sm:p-10 rounded-[16px] shadow-sm border border-[#1f1f1f] max-w-md w-full text-center">
          <h1 className="text-2xl font-bold text-white mb-6">Admin Access</h1>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full px-[16px] py-[12px] rounded-lg border border-[#2a2a2a] bg-[#141414] text-white focus:outline-none focus:border-[#00e5ff] transition-colors"
              />
            </div>
            {loginError && <p className="text-red-500 text-sm font-medium">{loginError}</p>}
            <button
              type="submit"
              className="w-full bg-[#00e5ff] text-[#0a0a0a] font-bold py-3 rounded-lg hover:brightness-110 hover:shadow-[0_0_20px_#00e5ff60] transition-all"
            >
              Enter
            </button>
          </form>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen py-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto bg-[#0a0a0a]">
      <h1 className="text-3xl sm:text-4xl font-bold text-white mb-10">Admin Dashboard</h1>

      {/* Write a New Post Section */}
      <section className="bg-[#141414] p-6 sm:p-10 rounded-[16px] shadow-sm border border-[#1f1f1f] mb-12">
        <h2 className="text-2xl font-bold text-white mb-8 pb-4 border-b border-[#1f1f1f]">
          Write a New Post
        </h2>
        
        <form onSubmit={handlePublish} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-white mb-2">Post Title</label>
            <input 
              type="text" 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter the title"
              className="w-full px-[16px] py-[12px] rounded-lg border border-[#2a2a2a] bg-[#141414] text-white focus:outline-none focus:border-[#00e5ff] transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-white mb-2">Slug</label>
            <input 
              type="text" 
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              placeholder="e.g. my-first-post"
              className="w-full px-[16px] py-[12px] rounded-lg border border-[#2a2a2a] bg-[#141414] text-white focus:outline-none focus:border-[#00e5ff] transition-colors"
            />
            <p className="mt-2 text-sm text-[#94a3b8] font-medium">
              URL-friendly name, e.g. my-first-post — no spaces
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-white mb-2">Content</label>
            {/* Implemented RichTextEditor Component */}
            <RichTextEditor content={content} onChange={setContent} />
          </div>

          <div className="pt-2">
            <button 
              type="submit"
              disabled={isSubmitting}
              className={`bg-[#00e5ff] text-[#0a0a0a] font-bold py-[12px] px-[32px] rounded-lg transition-all ${
                isSubmitting ? 'opacity-75 cursor-not-allowed' : 'hover:brightness-110 hover:shadow-[0_0_20px_#00e5ff60]'
              }`}
            >
              {isSubmitting ? 'Publishing...' : 'Publish Post'}
            </button>
            
            {/* Feedback messages below button */}
            {formError && (
              <p className="mt-4 text-red-500 font-medium">{formError}</p>
            )}
            {successMsg && (
              <p className="mt-4 text-green-500 font-medium">{successMsg}</p>
            )}
          </div>
        </form>
      </section>

      {/* Published Posts Section */}
      <section className="bg-[#141414] p-6 sm:p-10 rounded-[16px] shadow-sm border border-[#1f1f1f]">
        <h2 className="text-2xl font-bold text-white mb-6 pb-4 border-b border-[#1f1f1f]">
          Published Posts
        </h2>
        
        {posts.length === 0 ? (
          <p className="text-[#94a3b8] py-4 font-medium">No published posts yet.</p>
        ) : (
          <ul className="divide-y divide-[#1f1f1f]">
            {posts.map((post) => (
              <li key={post.slug} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 group">
                <div>
                  <h3 className="text-lg font-bold text-white group-hover:text-[#00e5ff] transition-colors">{post.title}</h3>
                  <p className="text-sm text-[#94a3b8] mt-1 font-medium">/{post.slug}</p>
                </div>
                <time className="text-sm font-medium text-[#94a3b8] whitespace-nowrap bg-[#1f1f1f] px-3 py-1 rounded-full border border-[#2a2a2a]">
                  {new Date(post.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric'
                  })}
                </time>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
