"use client";

import React from 'react';

export default function InfoPage() {
  const geneticsMetrics = [
    { label: "Base Pairs", value: "3.2 Billion", color: "border-blue-500", text: "text-blue-400" },
    { label: "Genes", value: "20,000+", color: "border-purple-500", text: "text-purple-400" },
    { label: "Generations", value: "7,500", color: "border-green-500", text: "text-green-400" },
    { label: "Divergence", value: "6M Years", color: "border-red-500", text: "text-red-400" },
  ];

  return (
    <div className="min-h-screen bg-neutral-950 text-white pt-32 pb-20 px-6">
      <div className="max-w-6xl mx-auto space-y-16">
        
        {/* Animated Header Section */}
        <section className="text-center relative py-10">
          <div className="absolute inset-0 bg-purple-600/10 blur-[120px] rounded-full"></div>
          <h1 className="relative text-4xl md:text-7xl font-black uppercase tracking-tight mb-6">
            Evolutionary <br /> 
            <span className="bg-linear-to-r from-red-500 via-purple-500 to-blue-600 bg-clip-text text-transparent italic">
              Data Core
            </span>
          </h1>
          <p className="relative text-gray-400 text-lg max-w-3xl mx-auto leading-relaxed">
            Understanding the biological blueprint that governs human existence. 
            From the first amino acids to the complex neural networks of today.
          </p>
        </section>

        {/* RGB Metric Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {geneticsMetrics.map((metric, index) => (
            <div key={index} className={`p-px rounded-2xl bg-white/5 border-t-4 ${metric.color} hover:animate-rgb-glow transition-all duration-300`}>
              <div className="bg-neutral-900/80 backdrop-blur-md rounded-xl p-6 text-center">
                <h3 className={`text-2xl md:text-3xl font-black mb-1 ${metric.text}`}>{metric.value}</h3>
                <p className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">{metric.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Detailed Explanatory Note on Genetic Evolution */}
        <div className="grid md:grid-cols-3 gap-8 items-start">
          
          <div className="md:col-span-2 space-y-8">
            <div className="p-8 rounded-[2.5rem] bg-neutral-900 border border-white/5 hover:border-purple-500/50 transition-colors shadow-2xl">
              <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
                <span className="p-2 bg-purple-600 rounded-lg text-sm">01</span>
                The Genetic Blueprint
              </h2>
              <div className="space-y-4 text-gray-300 leading-relaxed text-lg">
                <p>
                  Genetic evolution is the change in the inherited traits of a population through successive generations. 
                  In humans, this involves the shuffling and mutation of <strong>DNA (Deoxyribonucleic Acid)</strong>. 
                  Every cell in your body contains the history of billions of years of survival.
                </p>
                

[Image of the structure of DNA and double helix]

                <p>
                  Our evolution is driven by four primary mechanisms: <strong>Natural Selection</strong>, 
                  <strong>Genetic Drift</strong>, <strong>Mutation</strong>, and <strong>Gene Flow</strong>. 
                  As humans migrated across the planet, our genes adapted to new diseases, altitudes, and diets.
                </p>
              </div>
            </div>

            <div className="p-8 rounded-[2.5rem] bg-neutral-900 border border-white/5 hover:border-red-500/50 transition-colors">
              <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
                <span className="p-2 bg-red-600 rounded-lg text-sm">02</span>
                Hominid Divergence
              </h2>
              <p className="text-gray-300 text-lg">
                The human lineage diverged from the ancestors of modern chimpanzees approximately 6 million years ago. 
                Key genetic shifts in the <strong>MYH16 gene</strong> (muscle structure) and the <strong>FOXP2 gene</strong> 
                (speech and language) are what physically and cognitively separated <i>Homo sapiens</i> from other primates.
              </p>
              
            </div>
          </div>

          {/* Asset Gallery (n1, n2, n3) */}
          <div className="space-y-6">
             <div className="p-4 rounded-3xl bg-neutral-900 border border-white/10 group overflow-hidden">
                <img src="/n1.jpeg" alt="Evolution Stage 1" className="rounded-xl grayscale group-hover:grayscale-0 transition duration-500 w-full object-cover h-48" />
                <p className="mt-4 text-xs font-bold text-gray-500 uppercase tracking-tighter">Archaic Structure</p>
             </div>
             <div className="p-4 rounded-3xl bg-neutral-900 border border-white/10 group overflow-hidden">
                <img src="/n2.jpeg" alt="Evolution Stage 2" className="rounded-xl grayscale group-hover:grayscale-0 transition duration-500 w-full object-cover h-48" />
                <p className="mt-4 text-xs font-bold text-gray-500 uppercase tracking-tighter">Sapien Development</p>
             </div>
             <div className="p-4 rounded-3xl bg-neutral-900 border border-white/10 group overflow-hidden">
                <img src="/n3.jpeg" alt="Evolution Stage 3" className="rounded-xl grayscale group-hover:grayscale-0 transition duration-500 w-full object-cover h-48" />
                <p className="mt-4 text-xs font-bold text-gray-500 uppercase tracking-tighter">Synthetic Future</p>
             </div>
          </div>
        </div>

        {/* Global Summary */}
        <div className="p-10 rounded-[3rem] bg-linear-to-r from-blue-900/20 via-black to-red-900/20 border border-white/10 text-center">
          <h2 className="text-2xl font-bold mb-4 italic">"We are the only species capable of directing our own evolution."</h2>
          <div className="w-24 h-1 bg-linear-to-r from-transparent via-purple-500 to-transparent mx-auto"></div>
        </div>

      </div>
    </div>
  );
}