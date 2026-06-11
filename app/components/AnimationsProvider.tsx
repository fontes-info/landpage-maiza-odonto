'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function AnimationsProvider() {
  useGSAP(() => {
    // ── HERO — stagger entrance ──────────────────────────────────
    gsap.fromTo(
      '#home .anim-hero > *',
      { y: 32, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.75,
        ease: 'power3.out',
        stagger: 0.12,
        delay: 0.1,
      },
    );

    // ── SOBRE — slide from sides ─────────────────────────────────
    gsap.fromTo(
      '#sobre .anim-sobre-photo',
      { x: -64, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: '#sobre', start: 'top 78%' },
      },
    );

    gsap.fromTo(
      '#sobre .anim-sobre-text',
      { x: 64, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: '#sobre', start: 'top 78%' },
      },
    );

    // ── ESPECIALIDADES — header + cards ──────────────────────────
    gsap.fromTo(
      '#especialidades h2',
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: { trigger: '#especialidades', start: 'top 82%' },
      },
    );

    gsap.fromTo(
      '#especialidades .grid > div',
      { y: 56, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        ease: 'power3.out',
        stagger: 0.15,
        scrollTrigger: {
          trigger: '#especialidades .grid',
          start: 'top 88%',
        },
      },
    );

    // ── RESULTADOS — title + gallery ─────────────────────────────
    gsap.fromTo(
      '#resultados h2',
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: { trigger: '#resultados', start: 'top 82%' },
      },
    );

    gsap.fromTo(
      '#resultados .grid > div',
      { y: 56, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.65,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: {
          trigger: '#resultados .grid',
          start: 'top 88%',
        },
      },
    );

    // ── CONTATO — title + contact cards ──────────────────────────
    gsap.fromTo(
      '#contato h2',
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: { trigger: '#contato', start: 'top 82%' },
      },
    );

    gsap.fromTo(
      '#contato .anim-contact-items > *',
      { x: -32, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.65,
        ease: 'power3.out',
        stagger: 0.15,
        scrollTrigger: {
          trigger: '#contato .anim-contact-items',
          start: 'top 88%',
        },
      },
    );

    // ── FOOTER — fade in ─────────────────────────────────────────
    gsap.fromTo(
      'footer',
      { opacity: 0 },
      {
        opacity: 1,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: { trigger: 'footer', start: 'top 95%' },
      },
    );
  });

  return null;
}
