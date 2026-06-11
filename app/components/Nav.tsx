'use client';

import { useState, useEffect } from 'react';
import { NAV_LINKS } from '../data';

const WHATSAPP_URL =
  'https://wa.me/5599981279660?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20uma%20consulta!';

export default function Nav() {
  const [active, setActive] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setHasScrolled(window.scrollY > 50);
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

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const navLinks = NAV_LINKS.filter((l) => l.href !== '#contato');

  return (
    <>
      {/* Mobile full-screen overlay */}
      {menuOpen && (
        <div className='fixed inset-0 z-[200] bg-[#f7f4f0] flex flex-col items-center justify-center gap-10'>
          <button
            className='absolute top-6 right-8 text-3xl text-[#2b2b2b] bg-none border-none cursor-pointer'
            onClick={() => setMenuOpen(false)}
            aria-label='Fechar menu'
          >
            ✕
          </button>
          {NAV_LINKS.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              className='font-display text-[2rem] font-light text-[#2b2b2b] hover:text-[#c9a86c] transition-colors no-underline'
            >
              {label}
            </a>
          ))}
        </div>
      )}

      <nav
        className={`fixed top-0 left-0 right-0 z-[100] flex items-center justify-between px-[5vw] py-5 transition-all duration-[400ms] ${
          hasScrolled
            ? 'bg-[rgba(247,244,240,0.92)] backdrop-blur-[14px] shadow-[0_1px_0_rgba(0,0,0,0.06)]'
            : 'bg-transparent'
        }`}
      >
        {/* Logo */}
        <a
          href='#home'
          className='font-display text-[1.4rem] font-semibold tracking-[0.06em] text-[#2b2b2b] no-underline'
        >
          M<span className='text-[#c9a86c]'>.</span>D
        </a>

        {/* Desktop links */}
        <ul className='hidden md:flex gap-10 list-none items-center'>
          {navLinks.map(({ href, label }) => {
            const id = href.slice(1);
            return (
              <li key={href}>
                <a
                  href={href}
                  className={`text-[0.82rem] font-medium tracking-[0.1em] uppercase no-underline transition-colors duration-200 ${
                    active === id ? 'text-[#c9a86c]' : 'text-[#6b6560] hover:text-[#c9a86c]'
                  }`}
                >
                  {label}
                </a>
              </li>
            );
          })}
          <li>
            <a
              href={WHATSAPP_URL}
              target='_blank'
              rel='noopener noreferrer'
              className='bg-[#c9a86c] hover:bg-[#7b1d3a] text-white text-[0.78rem] font-medium tracking-[0.08em] uppercase px-5 py-2 rounded-full no-underline transition-all duration-200 hover:-translate-y-px'
            >
              Agendar Consulta
            </a>
          </li>
        </ul>

        {/* Mobile hamburger */}
        <button
          className='md:hidden flex flex-col gap-[5px] cursor-pointer bg-transparent border-none p-1'
          onClick={() => setMenuOpen(true)}
          aria-label='Abrir menu'
        >
          <span className='block w-6 h-[2px] bg-[#2b2b2b] rounded-sm' />
          <span className='block w-6 h-[2px] bg-[#2b2b2b] rounded-sm' />
          <span className='block w-6 h-[2px] bg-[#2b2b2b] rounded-sm' />
        </button>
      </nav>
    </>
  );
}
