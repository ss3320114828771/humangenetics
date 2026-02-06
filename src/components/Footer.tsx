"use client";

import React from 'react';
import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { name: 'WhatsApp', url: '#', color: 'border-green-500 text-green-500 hover:bg-green-500' },
    { name: 'YouTube', url: '#', color: 'border-red-600 text-red-600 hover:bg-red-600' },
    { name: 'Facebook', url: '#', color: 'border-blue-600 text-blue-600 hover:bg-blue-600' },
    { name: 'GitHub', url: '#', color: 'border-gray-400 text-gray-400 hover:bg-gray-400' },
  ];

  return (
    <footer className="relative bg-neutral-950 pt-20 pb-10 px-6 border-t-2 animate-rgb-glow">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        
        {/* Brand Section */}
        <div className="space-y-6">
          <h2 className="text-3xl font-black tracking-tighter italic">
            GENO<span className="text-blue-500">EVO</span>
          </h2>
          <p className="text-gray-500 text-sm leading-relaxed">
            Leading the global research in human genetic evolution and the 
            transition into the era of directed biological advancement.
          </p>
          <div className="flex gap-4">
            {socialLinks.map((social) => (
              <a 
                key={social.name} 
                href={social.url} 
                className={`w-10 h-10 border rounded-xl flex items-center justify-center text-xs font-bold transition-all duration-300 hover:text-white hover:-translate-y-2 ${social.color}`}
              >
                {social.name[0]}
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links Section */}
        <div className="space-y-6">
          <h4 className="text-sm font-black uppercase tracking-widest text-white">Archives</h4>
          <ul className="space-y-4 text-gray-500 text-sm">
            <li><Link href="/genetics" className="hover:text-blue-500 transition">Genomic Sequences</Link></li>
            <li><Link href="/history" className="hover:text-purple-500 transition">Evolutionary Timeline</Link></li>
            <li><Link href="/info" className="hover:text-red-500 transition">Research Data</Link></li>
            <li><Link href="/contact" className="hover:text-green-500 transition">Lab Access</Link></li>
          </ul>
        </div>

        {/* Contact Table Section */}
        <div className="space-y-6">
          <h4 className="text-sm font-black uppercase tracking-widest text-white">Lab Contact</h4>
          <div className="bg-neutral-900/50 rounded-2xl border border-white/5 overflow-hidden">
            <table className="w-full text-[10px] text-left">
              <tbody className="divide-y divide-white/5">
                <tr>
                  <td className="p-3 text-gray-500 uppercase font-bold">Email</td>
                  <td className="p-3 text-blue-400">evo@lab.net</td>
                </tr>
                <tr>
                  <td className="p-3 text-gray-500 uppercase font-bold">Phone</td>
                  <td className="p-3 text-gray-300">+1-GENE-DATA</td>
                </tr>
                <tr>
                  <td className="p-3 text-gray-500 uppercase font-bold">Region</td>
                  <td className="p-3 text-gray-300">Global Hub</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Suggestion & Newsletter */}
        <div className="space-y-6">
          <h4 className="text-sm font-black uppercase tracking-widest text-white">Suggestions</h4>
          <div className="space-y-3">
            <input 
              type="email" 
              placeholder="Join the Genome List" 
              className="w-full bg-neutral-900 border border-white/10 p-4 rounded-2xl text-xs outline-none focus:border-purple-500 transition"
            />
            <button className="w-full py-4 bg-white text-black text-xs font-black uppercase tracking-widest rounded-2xl hover:bg-linear-to-r from-blue-500 to-purple-600 hover:text-white transition-all duration-500">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-bold text-gray-600 uppercase tracking-[0.3em]">
        <p>© {currentYear} Genetic Evolution Project</p>
        <div className="flex gap-8">
          <span className="hover:text-white cursor-pointer transition">Privacy Protocol</span>
          <span className="hover:text-white cursor-pointer transition">Ethics Board</span>
        </div>
      </div>
    </footer>
  );
}