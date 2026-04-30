'use client';

import { useState } from 'react';

export default function ShareButtons({ title }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy', err);
    }
  };

  const shareTwitter = () => {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(`Check out this article: ${title}`);
    window.open(`https://twitter.com/intent/tweet?url=${url}&text=${text}`, '_blank');
  };

  return (
    <div className="flex items-center gap-4">
      <span className="text-[#94a3b8] text-[0.9rem]">Share this article:</span>
      <div className="flex items-center gap-2">
        <button 
          onClick={shareTwitter}
          className="px-4 py-1.5 rounded-full border border-[#1f1f1f] text-[#94a3b8] text-[0.8rem] hover:border-[#00e5ff] hover:text-[#00e5ff] transition-colors bg-transparent"
        >
          Twitter
        </button>
        <button 
          onClick={handleCopy}
          className="px-4 py-1.5 rounded-full border border-[#1f1f1f] text-[#94a3b8] text-[0.8rem] hover:border-[#00e5ff] hover:text-[#00e5ff] transition-colors bg-transparent w-[100px]"
        >
          {copied ? 'Copied!' : 'Copy Link'}
        </button>
      </div>
    </div>
  );
}
