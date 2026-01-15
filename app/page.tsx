'use client';
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

// Mock Ads Data
const ADS = [
  { id: 1, text: "PROMO: 1GB FOR 500 TZS!", sub: "Limited time offer - Magufuli Station" },
  { id: 2, text: "NEW: MABIBO NODE IS LIVE", sub: "Enjoy seamless roaming between zones" },
  { id: 3, text: "RELIABLE INTERNET 24/7", sub: "Powered by MikroTik v7 Technology" },
];

export default function StaticFrontPage() {
  const sliderRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const panels = gsap.utils.toArray('.ad-slide');
      gsap.to(panels, {
        xPercent: -100 * (panels.length - 1),
        ease: "none",
        duration: 15, // Speed of the transition
        repeat: -1,
        yoyo: true,
      });
    }, sliderRef);
    return () => ctx.revert();
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-blue-500">
      
      {/* --- GSAP AD SLIDER --- */}
      <div className="bg-blue-600 py-3 overflow-hidden border-b border-blue-400/20" ref={sliderRef}>
        <div className="flex whitespace-nowrap">
          {ADS.concat(ADS).map((ad, i) => ( // Doubled for seamless loop
            <div key={i} className="ad-slide min-w-full px-10 text-center">
              <span className="font-black uppercase tracking-widest text-sm md:text-lg">
                {ad.text} <span className="mx-4 text-blue-300">•</span> {ad.sub}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* --- HERO SECTION --- */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        <header className="mb-16">
          <h1 className="text-6xl md:text-8xl font-black italic tracking-tighter mb-4">
            VOUCHER<span className="text-blue-600">.</span>GEN
          </h1>
          <p className="text-zinc-400 text-xl max-w-xl">
            Centralized network management for Magufuli and Mabibo hotspots. 
            Generate, manage, and monitor vouchers in real-time.
          </p>
        </header>

        {/* --- ROUTER STATUS GRID --- */}
        <div className="grid md:grid-cols-2 gap-8">
          
          {/* Router Card 1 */}
          <div className="group relative bg-zinc-900/50 border border-zinc-800 p-8 rounded-3xl hover:bg-zinc-900 transition-all">
            <div className="flex justify-between items-start mb-12">
              <div className="h-12 w-12 bg-blue-600 rounded-full flex items-center justify-center font-bold">M1</div>
              <div className="flex items-center gap-2 px-3 py-1 bg-green-500/10 text-green-500 rounded-full text-xs font-bold uppercase">
                <span className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></span> Online
              </div>
            </div>
            <h2 className="text-3xl font-bold mb-1">Magufuli Node</h2>
            <p className="font-mono text-zinc-500 mb-8">105.21.160.10</p>
            <button className="w-full bg-white text-black font-bold py-4 rounded-2xl group-hover:bg-blue-500 group-hover:text-white transition-all">
              Manage Node
            </button>
          </div>

          {/* Router Card 2 */}
          <div className="group relative bg-zinc-900/50 border border-zinc-800 p-8 rounded-3xl hover:bg-zinc-900 transition-all">
            <div className="flex justify-between items-start mb-12">
              <div className="h-12 w-12 bg-purple-600 rounded-full flex items-center justify-center font-bold">M2</div>
              <div className="flex items-center gap-2 px-3 py-1 bg-green-500/10 text-green-500 rounded-full text-xs font-bold uppercase">
                <span className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></span> Online
              </div>
            </div>
            <h2 className="text-3xl font-bold mb-1">Mabibo Node</h2>
            <p className="font-mono text-zinc-500 mb-8">154.73.65.30</p>
            <button className="w-full bg-white text-black font-bold py-4 rounded-2xl group-hover:bg-purple-500 group-hover:text-white transition-all">
              Manage Node
            </button>
          </div>

        </div>

        {/* --- QUICK STATS --- */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
            {['Active Users', 'Data Used', 'Total Vouchers', 'Uptime'].map((stat) => (
                <div key={stat} className="p-4 border border-zinc-800 rounded-xl text-center">
                    <p className="text-zinc-500 text-xs uppercase font-bold">{stat}</p>
                    <p className="text-xl font-bold">--</p>
                </div>
            ))}
        </div>
      </div>

    </div>
  );
}