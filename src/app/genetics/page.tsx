"use client";

import React from 'react';

export default function GeneticsPage() {
  const evolutionStages = [
    { title: "Paleolithic Era", trait: "Bipedalism", code: "H-GEN-01", color: "border-blue-500", glow: "shadow-blue-900/40" },
    { title: "Mesolithic Era", trait: "Brain Expansion", code: "H-GEN-02", color: "border-purple-500", glow: "shadow-purple-900/40" },
    { title: "Neolithic Era", trait: "Lactose Persistence", code: "H-GEN-03", color: "border-green-500", glow: "shadow-green-900/40" },
    { title: "Future Era", trait: "Neural Linkage", code: "H-GEN-04", color: "border-red-500", glow: "shadow-red-900/40" },
  ];

  return (
    <div className="min-h-screen bg-neutral-950 text-white pt-32 pb-20 px-4 md:px-8">
      <div className="max-w-6xl mx-auto space-y-16">
        
        {/* HEADER SECTION WITH RGB ANIMATION */}
        <section className="text-center space-y-4">
          <div className="inline-block p-0.5 rounded-full bg-linear-to-r from-red-500 via-blue-500 to-green-500 animate-rgb-glow mb-4">
            <div className="px-6 py-1 bg-black rounded-full text-[10px] font-black tracking-widest uppercase text-white">
              Biological Sequence Analysis
            </div>
          </div>
          <h1 className="text-5xl md:text-8xl font-black tracking-tighter italic">
            GENETIC <span className="text-transparent bg-clip-text bg-linear-to-r from-cyan-400 to-blue-600">ARCHIVES</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
            Exploring the 3.2 billion base pairs that define the human condition and tracing 
            the mutations that turned primates into philosophers.
          </p>
        </section>

        {/* GENETIC EVOLUTION NOTE SECTION */}
        <div className="grid lg:grid-cols-2 gap-12 items-center bg-neutral-900/30 p-8 rounded-[40px] border border-white/5">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold border-l-4 border-cyan-500 pl-4">The Evolution of DNA</h2>
            <p className="text-gray-300 leading-relaxed text-lg">
              Genetic evolution in humans is the result of <strong>Genomic Plasticity</strong>. 
              Over millions of years, our ancestors underwent horizontal gene transfers and 
              point mutations in the <strong>HAR1 (Human Accelerated Region 1)</strong>, which 
              is responsible for the unique folding of the human cerebral cortex.
            </p>
            <p className="text-gray-300 leading-relaxed">
              Unlike other primates, humans possess a specific version of the <strong>FOXP2 gene</strong>, 
              which enabled the precise fine-motor control required for complex speech—the 
              foundational catalyst for human civilization.
            </p>
          </div>
          
          {/* MULTI-COLORED BOXED METRICS */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-6 bg-blue-600/10 border border-blue-500/50 rounded-3xl text-center">
              <span className="text-xs text-blue-400 font-mono">Similarity</span>
              <h4 className="text-3xl font-black">98.8%</h4>
              <p className="text-[10px] text-gray-500 uppercase">Chimpanzee DNA Gap</p>
            </div>
            <div className="p-6 bg-purple-600/10 border border-purple-500/50 rounded-3xl text-center">
              <span className="text-xs text-purple-400 font-mono">Size</span>
              <h4 className="text-3xl font-black">3.2Gb</h4>
              <p className="text-[10px] text-gray-500 uppercase">Human Genome Size</p>
            </div>
            <div className="p-6 bg-green-600/10 border border-green-500/50 rounded-3xl text-center">
              <span className="text-xs text-green-400 font-mono">Genes</span>
              <h4 className="text-3xl font-black">20,000</h4>
              <p className="text-[10px] text-gray-500 uppercase">Protein Coding Genes</p>
            </div>
            <div className="p-6 bg-red-600/10 border border-red-500/50 rounded-3xl text-center">
              <span className="text-xs text-red-400 font-mono">Mutations</span>
              <h4 className="text-3xl font-black">100+</h4>
              <p className="text-[10px] text-gray-500 uppercase">New Genom. Changes</p>
            </div>
          </div>
        </div>

        {/* IMAGE PLACEHOLDER GRID (Using your required naming) */}
        <section className="grid md:grid-cols-3 gap-6">
          <div className="group relative overflow-hidden rounded-3xl border border-white/10 aspect-square">
            <img src="/n1.jpeg" alt="Ancestral DNA" className="object-cover w-full h-full grayscale group-hover:grayscale-0 group-hover:scale-110 transition duration-700" />
            <div className="absolute inset-0 bg-linear-to-t from-black to-transparent opacity-60"></div>
            <span className="absolute bottom-6 left-6 font-bold text-xs tracking-widest">ARCHAIC GENOME</span>
          </div>
          <div className="group relative overflow-hidden rounded-3xl border border-white/10 aspect-square">
            <img src="/n2.jpeg" alt="Modern Genome" className="object-cover w-full h-full grayscale group-hover:grayscale-0 group-hover:scale-110 transition duration-700" />
            <div className="absolute inset-0 bg-linear-to-t from-black to-transparent opacity-60"></div>
            <span className="absolute bottom-6 left-6 font-bold text-xs tracking-widest">SAPIENS SEQUENCE</span>
          </div>
          <div className="group relative overflow-hidden rounded-3xl border border-white/10 aspect-square">
            <img src="/n3.jpeg" alt="Future Evolution" className="object-cover w-full h-full grayscale group-hover:grayscale-0 group-hover:scale-110 transition duration-700" />
            <div className="absolute inset-0 bg-linear-to-t from-black to-transparent opacity-60"></div>
            <span className="absolute bottom-6 left-6 font-bold text-xs tracking-widest">SYNTHETIC FUTURE</span>
          </div>
        </section>

        {/* EVOLUTIONARY TIMELINE CARDS */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {evolutionStages.map((stage, idx) => (
            <div 
              key={idx} 
              className={`p-6 bg-neutral-900 border-t-4 ${stage.color} rounded-2xl shadow-xl hover:-translate-y-2 transition-transform duration-300`}
            >
              <h5 className="text-[10px] font-mono text-gray-500 mb-2">{stage.code}</h5>
              <h4 className="text-xl font-bold mb-1">{stage.title}</h4>
              <p className="text-sm text-gray-400">{stage.trait}</p>
              <div className="mt-4 h-1 w-full bg-white/5 overflow-hidden rounded-full">
                 <div className={`h-full bg-current ${stage.color.replace('border', 'bg')} animate-pulse w-[70%]`}></div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}