'use client';

import { useState, useEffect } from 'react';
import { NAV_LINKS } from '../data';

export default function Nav() {
  const [active, setActive] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setHasScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { threshold: 0.3, rootMargin: '-64px 0px 0px 0px' },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm transition-transform duration-300 md:translate-y-0 ${
        hasScrolled ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      <div className='max-w-5xl mx-auto px-6 h-16 flex items-center justify-between'>
        {/* Logo */}
        <a
          href='#home'
          className='text-[#7B1D3A] font-bold text-xl tracking-wider'
        >
          M<span className='text-[#C09040]'>.</span>D
        </a>

        {/* Desktop links */}
        <div className='hidden md:flex gap-1 items-center'>
          {NAV_LINKS.map(({ href, label }) => {
            const id = href.slice(1);
            return (
              <a
                key={href}
                href={href}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                  active === id
                    ? 'bg-[#C09040] text-white'
                    : 'text-gray-600 hover:text-[#7B1D3A]'
                }`}
              >
                {label}
              </a>
            );
          })}
        </div>

        {/* Mobile hamburger */}
        <button
          className='md:hidden p-2 text-[#7B1D3A]'
          onClick={() => setMenuOpen((v) => !v)}
          aria-label='Abrir menu'
        >
          <svg
            className='w-6 h-6'
            fill='none'
            stroke='currentColor'
            viewBox='0 0 24 24'
          >
            {menuOpen ? (
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth={2}
                d='M6 18L18 6M6 6l12 12'
              />
            ) : (
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth={2}
                d='M4 6h16M4 12h16M4 18h16'
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className='md:hidden bg-white border-t border-gray-100 px-6 py-4 flex flex-col gap-2'>
          {NAV_LINKS.map(({ href, label }) => {
            const id = href.slice(1);
            return (
              <a
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className={`px-4 py-2 rounded-full text-sm font-medium text-center transition-all ${
                  active === id
                    ? 'bg-[#C09040] text-white'
                    : 'text-gray-600 hover:text-[#7B1D3A]'
                }`}
              >
                {label}
              </a>
            );
          })}
        </div>
      )}
    </nav>
  );
}
