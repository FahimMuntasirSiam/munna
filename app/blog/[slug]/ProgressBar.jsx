'use client';

import { useEffect, useState } from 'react';

export default function ProgressBar({ color = 'linear-gradient(90deg, #c9a98a, #e8c9a0)' }) {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight;
      const winHeight = window.innerHeight;
      
      const scrollPercent = scrollTop / (docHeight - winHeight);
      setWidth(Math.min(scrollPercent * 100, 100));
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial call
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div 
      className="fixed top-0 left-0 h-[3px] z-[9999] transition-[width] duration-100 ease-out"
      style={{ 
        width: `${width}%`,
        background: color
      }}
    />
  );
}


