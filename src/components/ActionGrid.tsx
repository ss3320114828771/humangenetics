"use client";

import React from 'react';

export default function ActionGrid() {
  const socialActions = [
    {
      name: 'YouTube',
      label: 'Watch Evolution',
      color: 'from-red-600 to-rose-700',
      glow: 'shadow-red-500/40',
      icon: '▶',
      link: 'https://youtube.com'
    },
    {
      name: 'WhatsApp',
      label: 'Join Community',
      color: 'from-green-500 to-emerald-600',
      glow: 'shadow-green-500/40',
      icon: '💬',
      link: 'https://whatsapp.com'
    },
    {
      name: 'Facebook',
      label: 'Latest Updates',
      color: 'from-blue-600 to-indigo-700',
      glow: 'shadow-blue-500/40',
      icon: 'f',
      link: 'https://facebook.com'
    },
    {
      name: 'GitHub',
      label: 'Open Source',
      color: 'from-gray-700 to-black',
      glow: 'shadow-white/20',
      icon: 'git',
      link: 'https://github.com'
    }
  ];

  return (
    <section className="py-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {socialActions.map((action, idx) => (
          <a
            key={idx}
            href={action.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative"
          >
            {/* BACKGROUND GLOW EFFECT */}
            <div className={`absolute -inset-0.5 bg-linear-to-r ${action.color} rounded-4xl opacity-30 group-hover:opacity-100 transition duration-500 blur-xl group-hover:blur-2xl`}></div>
            
            {/* MAIN BUTTON BODY */}
            <div className="relative bg-neutral-900 border border-white/10 p-8 rounded-4xl flex flex-col items-center text-center space-y-4 hover:border-white/30 transition-all duration-300">
              
              {/* ICON BOX */}
              <div className={`w-14 h-14 flex items-center justify-center rounded-2xl bg-linear-to-br ${action.color} text-white text-xl font-black shadow-lg ${action.glow}`}>
                {action.icon}
              </div>

              {/* TEXT CONTENT */}
              <div>
                <h3 className="text-xs font-black uppercase tracking-[0.2em] text-gray-500 group-hover:text-white transition-colors">
                  {action.name}
                </h3>
                <p className="text-sm font-bold text-gray-300 mt-1">
                  {action.label}
                </p>
              </div>

              {/* RGB LINE ANIMATION (HOVER) */}
              <div className="w-0 group-hover:w-full h-0.5 bg-linear-to-r from-transparent via-white to-transparent transition-all duration-500"></div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}