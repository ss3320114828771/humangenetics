"use client";

import React from 'react';
import ActionGrid from '@/components/ActionGrid';

export default function HomePage() {
  return (
    <main className="relative min-h-screen bg-neutral-950 text-white overflow-hidden">
      
      {/* 1. ADVANCED POLY-COLORED BACKGROUND MESH */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-150 h-150 bg-red-600/10 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute top-[20%] right-[-5%] w-125 h-125 bg-blue-600/10 rounded-full blur-[150px]"></div>
        <div className="absolute bottom-[-10%] left-[20%] w-175 h-175 bg-purple-600/10 rounded-full blur-[130px] animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-24">
        
        {/* 2. HERO INTRODUCTION */}
        <section className="text-center space-y-8 mb-24">
          <div className="inline-block p-px rounded-full bg-linear-to-r from-red-500 via-blue-500 to-green-500 animate-rgb-glow">
            <div className="px-6 py-2 bg-black rounded-full text-[10px] font-black tracking-[0.4em] uppercase">
              The Great Human Narrative
            </div>
          </div>
          
          <h1 className="text-5xl md:text-9xl font-black tracking-tighter leading-none uppercase italic">
            GENETIC <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-400 via-purple-500 to-red-500">
              EVOLUTION
            </span>
          </h1>

          <p className="max-w-3xl mx-auto text-gray-400 text-lg md:text-xl leading-relaxed">
            From the deep-time origins of the <strong>Hominid lineage</strong> to the modern digital 
            transformation. We explore the 6-million-year journey encoded in every cell of your body.
          </p>
        </section>

        {/* 3. MULTI-COLORED BOXED YOUTUBE SECTION */}
        <section className="mb-24">
          <div className="group relative p-1 rounded-[3rem] bg-linear-to-br from-blue-600 via-purple-600 to-red-600 shadow-2xl transition-all hover:scale-[1.01]">
            <div className="bg-neutral-950 rounded-[2.8rem] overflow-hidden aspect-video relative">
              <iframe 
                className="w-full h-full opacity-80 group-hover:opacity-100 transition-opacity"
                src="https://www.youtube.com/embed/S_8nBv-g_I8" 
                title="Human Evolution Documentary"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </section>

        {/* 4. ASSET GALLERY (n1, n2, n3) */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          <div className="space-y-4 group">
            <div className="overflow-hidden rounded-4xl border border-white/10 aspect-4/5 relative">
              <img src="/n1.jpeg" alt="Ancient Ancestors" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
              <div className="absolute inset-0 bg-linear-to-t from-black/80 to-transparent flex items-end p-8">
                <h4 className="text-xl font-bold uppercase italic">The Origin</h4>
              </div>
            </div>
            <p className="text-sm text-gray-500 px-2 leading-relaxed italic">Tracing the first bipedal adaptations in central Africa.</p>
          </div>

          <div className="space-y-4 group">
            <div className="overflow-hidden rounded-4xl border border-white/10 aspect-4/5 relative">
              <img src="/n2.jpeg" alt="Development" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
              <div className="absolute inset-0 bg-linear-to-t from-black/80 to-transparent flex items-end p-8">
                <h4 className="text-xl font-bold uppercase italic">Expansion</h4>
              </div>
            </div>
            <p className="text-sm text-gray-500 px-2 leading-relaxed italic">The cognitive revolution and the mastery of fire and tools.</p>
          </div>

          <div className="space-y-4 group">
            <div className="overflow-hidden rounded-4xl border border-white/10 aspect-4/5 relative">
              <img src="/n3.jpeg" alt="Future" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
              <div className="absolute inset-0 bg-linear-to-t from-black/80 to-transparent flex items-end p-8">
                <h4 className="text-xl font-bold uppercase italic">The Future</h4>
              </div>
            </div>
            <p className="text-sm text-gray-500 px-2 leading-relaxed italic">Bio-digital convergence and the next stage of human life.</p>
          </div>
        </section>

        {/* 5. POLY-FEATURED ACTION GRID */}
        <section className="space-y-12">
          <div className="text-center">
            <h2 className="text-3xl font-black uppercase tracking-tighter italic">Connect with the Evolution</h2>
            <div className="w-20 h-1 bg-linear-to-r from-red-500 to-blue-500 mx-auto mt-2"></div>
          </div>
          <ActionGrid />
        </section>

      </div>
    </main>
  );
}