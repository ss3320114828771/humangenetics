"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll effect for glassmorphism transition
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Genetics', href: '/genetics' },
    { name: 'History', href: '/history' },
    { name: 'Info', href: '/info' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-100 transition-all duration-300 ${
      scrolled ? 'bg-black/80 backdrop-blur-xl' : 'bg-transparent'
    }`}>
      {/* THE RGB BOTTOM BORDER */}
      <div className="absolute bottom-0 w-full h-0.5 animate-rgb-glow opacity-70"></div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo with Poly-colored Gradient */}
          <div className="shrink-0 flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-linear-to-tr from-red-500 via-purple-500 to-blue-500 animate-pulse"></div>
            <Link href="/" className="text-xl md:text-2xl font-black tracking-tighter text-white uppercase italic">
              GENO<span className="text-blue-500">EVO</span>
            </Link>
          </div>

          {/* Desktop Links (Hidden on Mobile) */}
          <div className="hidden md:block">
            <div className="flex items-center space-x-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="px-5 py-2 text-[11px] font-black uppercase tracking-[0.2em] text-gray-400 hover:text-white hover:bg-white/5 rounded-full transition-all duration-300"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* CTA Button (Desktop) */}
          <div className="hidden md:block">
             <button className="px-6 py-2 bg-linear-to-r from-blue-600 to-purple-600 rounded-full text-[10px] font-black tracking-widest uppercase hover:scale-105 active:scale-95 transition-all shadow-[0_0_15px_rgba(37,99,235,0.3)]">
                Launch Lab
             </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-400 hover:text-white p-2"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`${isOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'} fixed inset-0 top-20 bg-black/95 backdrop-blur-2xl z-[-1] transition-all duration-500 md:hidden border-t border-white/10`}>
        <div className="flex flex-col items-center justify-center h-full space-y-8 px-6">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-3xl font-black uppercase tracking-tighter text-gray-500 hover:text-blue-500 transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <div className="w-full h-px bg-linear-to-r from-transparent via-white/20 to-transparent"></div>
          <button className="w-full py-4 bg-white text-black font-black uppercase tracking-widest rounded-2xl">
            Join the Evolution
          </button>
        </div>
      </div>
    </nav>
  );
}