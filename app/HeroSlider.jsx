"use client";

import { useState, useEffect } from 'react';

const slides = [
  {
    id: 1,
    gradient: 'linear-gradient(135deg, #c9b99a, #e8d9c5)',
    date: 'Thursday, February 10, 2023',
    title: 'Desert Dreams Where Sky Meets Soul',
    excerpt: 'Explore the infinite beauty of the shifting dunes and the silence that speaks to the heart.',
  },
  {
    id: 2,
    gradient: 'linear-gradient(135deg, #a8c5b5, #d4e8df)',
    date: 'Friday, March 15, 2023',
    title: 'Wanderlust in White, Two Souls, One Horizon',
    excerpt: 'A journey through serene landscapes where every breath feels like a new beginning.',
  },
  {
    id: 3,
    gradient: 'linear-gradient(135deg, #b5b8c8, #d8dae8)',
    date: 'Saturday, April 22, 2023',
    title: 'The Golden Hour Indoors: Reading, Thinking, Being',
    excerpt: 'Finding peace in the small moments of quiet reflection and the warmth of a good book.',
  },
];

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full h-[320px] lg:h-[480px] overflow-hidden group">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ background: slide.gradient }}
        >
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/28 flex items-center justify-center">
            <div className="max-w-[1200px] mx-auto px-4 w-full flex flex-col items-center text-center">
              {/* Date */}
              <span className="text-[rgba(255,255,255,0.8)] text-[0.75rem] font-medium tracking-[0.1em] uppercase mb-4 font-[family-name:var(--font-lato)]">
                {slide.date}
              </span>
              
              {/* Title */}
              <h1 className="text-white text-[clamp(1.6rem,4vw,2.4rem)] font-bold leading-[1.3] mb-4 max-w-[520px] font-[family-name:var(--font-playfair)]">
                {slide.title}
              </h1>
              
              {/* Excerpt */}
              <p className="text-white opacity-85 text-[0.85rem] leading-[1.6] mb-8 max-w-[420px] line-clamp-2 font-[family-name:var(--font-lato)]">
                {slide.excerpt}
              </p>
              
              {/* CTA Button */}
              <button className="bg-[#c9a98a] hover:bg-[#b8957a] text-white text-[0.7rem] font-bold tracking-[0.15em] uppercase px-[28px] py-[10px] transition-colors cursor-pointer">
                READ MORE
              </button>
            </div>
          </div>
        </div>
      ))}

      {/* Slider Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-3 z-10">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-[7px] h-[7px] rounded-full transition-all duration-300 ${
              index === currentSlide 
                ? 'bg-white scale-[1.3]' 
                : 'bg-white/45 hover:bg-white/70'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
