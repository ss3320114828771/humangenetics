"use client";

import React from 'react';

export default function HistoryPage() {
  const historyMilestones = [
    {
      era: "6 Million Years Ago",
      species: "Sahelanthropus tchadensis",
      event: "The Divergence",
      detail: "Our lineage split from the ancestors of chimpanzees, marking the start of bipedal adaptation.",
      color: "border-red-500",
      glow: "shadow-red-500/20"
    },
    {
      era: "2.5 Million Years Ago",
      species: "Homo habilis",
      event: "The Tool Revolution",
      detail: "Introduction of stone tools (Oldowan technology) which catalyzed brain growth through diet shifts.",
      color: "border-blue-500",
      glow: "shadow-blue-500/20"
    },
    {
      era: "300,000 Years Ago",
      species: "Homo sapiens",
      event: "Cognitive Emergence",
      detail: "Anatomically modern humans emerge in Africa, featuring the first signs of symbolic art and ritual.",
      color: "border-green-500",
      glow: "shadow-green-500/20"
    },
    {
      era: "12,000 Years Ago",
      species: "Homo sapiens sapiens",
      event: "The Agricultural Shift",
      detail: "Genetic selection for lactose persistence and starch digestion as we settled into civilizations.",
      color: "border-purple-500",
      glow: "shadow-purple-500/20"
    }
  ];

  return (
    <div className="min-h-screen bg-neutral-950 text-white pt-32 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Section */}
        <section className="mb-20 text-center space-y-4">
          <h1 className="text-5xl md:text-8xl font-black tracking-tighter uppercase italic">
            CHRONO <span className="text-transparent bg-clip-text bg-linear-to-r from-red-500 via-orange-500 to-yellow-500">HISTORY</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            A deep-time perspective on the mutations and migrations that sculpted the human spirit.
          </p>
        </section>

        {/* Local Assets Display (n1, n2, n3) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
          {['n1.jpeg', 'n2.jpeg', 'n3.jpeg'].map((img, i) => (
            <div key={i} className="group relative overflow-hidden rounded-4xl border-2 border-white/5 animate-rgb-glow">
              <img 
                src={`/${img}`} 
                alt="Evolutionary History" 
                className="w-full h-64 object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-110 group-hover:scale-100"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors" />
            </div>
          ))}
        </div>

        {/* Evolutionary Timeline Pipeline */}
        <div className="relative space-y-12">
          {/* Vertical Line for Desktop */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-linear-to-b from-red-500 via-blue-500 to-purple-500 hidden md:block" />

          {historyMilestones.map((item, idx) => (
            <div key={idx} className={`flex flex-col md:flex-row items-center justify-between w-full ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
              <div className="w-full md:w-5/12">
                <div className={`p-8 rounded-3xl bg-neutral-900/80 border-2 ${item.color} ${item.glow} backdrop-blur-md hover:scale-105 transition-transform duration-500`}>
                  <span className="text-xs font-mono font-bold text-gray-500 tracking-widest">{item.era}</span>
                  <h3 className="text-2xl font-black mt-2 mb-1 uppercase tracking-tight">{item.event}</h3>
                  <h4 className={`text-sm font-bold mb-4 italic ${item.color.replace('border', 'text')}`}>{item.species}</h4>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.detail}</p>
                </div>
              </div>
              
              {/* Timeline Center Point */}
              <div className="z-10 w-10 h-10 rounded-full bg-black border-4 border-white flex items-center justify-center my-6 md:my-0">
                <div className={`w-3 h-3 rounded-full ${item.color.replace('border', 'bg')} animate-ping`} />
              </div>
              
              <div className="hidden md:block w-5/12" />
            </div>
          ))}
        </div>

        {/* History Explanatory Note */}
        <section className="mt-32 p-10 rounded-[3rem] border border-white/10 bg-linear-to-br from-neutral-900 to-black relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10 text-9xl font-black tracking-tighter select-none uppercase">
            History
          </div>
          <div className="relative z-10 space-y-6">
            <h2 className="text-3xl font-bold">The Genetic Narrative</h2>
            <div className="grid md:grid-cols-2 gap-8 text-gray-400 leading-relaxed">
              <p>
                The history of human evolution is recorded in our junk DNA—sections of the genome that don't code for proteins but act as an archaeological record. By tracking <strong>Mitochondrial DNA (mtDNA)</strong>, we can trace our maternal lineage back to a single woman in Africa nearly 200,000 years ago, known as "Mitochondrial Eve."
              </p>
              <p>
                As our ancestors moved into different climates, the <strong>history of selection</strong> became visible. In high altitudes like Tibet, humans evolved a gene variant (EPAS1) to survive low oxygen. In Europe, the mutation for <strong>Lactase Persistence</strong> occurred only 7,000 years ago, showing that our history is still being written in real-time.
              </p>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}