'use client';
import React, { useState } from 'react';
import { 
  Radio, 
  Settings, 
  ShieldCheck, 
  Activity, 
  Cpu, 
  HardDrive, 
  RefreshCcw,
  Lock,
  Globe,
  Terminal
} from 'lucide-react';

const NODES = [
  {
    name: "Magufuli Station",
    ip: "105.21.160.10",
    status: "online",
    cpu: "12%",
    ram: "128MB / 512MB",
    version: "RouterOS v7.12",
    uptime: "12d 04h 22m"
  },
  {
    name: "Mabibo Station",
    ip: "154.73.65.30",
    status: "online",
    cpu: "45%",
    ram: "210MB / 512MB",
    version: "RouterOS v7.10",
    uptime: "05d 11h 04m"
  }
];

export default function NodeConfigPage() {
  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-2 duration-500">
      
      {/* --- HEADER --- */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-black italic tracking-tighter text-white uppercase">
            Node Config<span className="text-blue-600">.</span>
          </h1>
          <p className="text-zinc-500 text-sm font-medium uppercase tracking-widest mt-1">
            Router Hardware & API Integration Settings
          </p>
        </div>
        <button className="bg-zinc-900 border border-zinc-800 text-zinc-400 p-3 rounded-2xl hover:text-white transition-all">
          <RefreshCcw size={20} />
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {NODES.map((node, i) => (
          <div key={i} className="bg-zinc-900 border border-zinc-800 rounded-[2.5rem] overflow-hidden group">
            
            {/* Node Banner */}
            <div className="bg-gradient-to-r from-zinc-800 to-zinc-900 p-8 flex justify-between items-center border-b border-zinc-800">
              <div className="flex items-center gap-4">
                <div className="h-14 w-14 bg-black rounded-2xl flex items-center justify-center text-blue-500 shadow-inner">
                  <Radio size={28} />
                </div>
                <div>
                  <h2 className="text-xl font-black text-white italic">{node.name}</h2>
                  <p className="text-xs font-mono text-zinc-500 uppercase tracking-tighter">{node.ip}</p>
                </div>
              </div>
              <div className="text-right">
                <span className="px-3 py-1 bg-green-500/10 text-green-500 text-[10px] font-black rounded-full uppercase border border-green-500/20">
                  Healthy
                </span>
                <p className="text-[10px] text-zinc-600 mt-2 font-bold uppercase">{node.version}</p>
              </div>
            </div>

            {/* Performance Metrics */}
            <div className="grid grid-cols-3 border-b border-zinc-800">
              <div className="p-6 border-r border-zinc-800 text-center">
                <Cpu size={16} className="mx-auto text-zinc-600 mb-2" />
                <p className="text-[10px] font-bold text-zinc-500 uppercase">CPU Load</p>
                <p className="text-lg font-black text-white">{node.cpu}</p>
              </div>
              <div className="p-6 border-r border-zinc-800 text-center">
                <HardDrive size={16} className="mx-auto text-zinc-600 mb-2" />
                <p className="text-[10px] font-bold text-zinc-500 uppercase">RAM Usage</p>
                <p className="text-sm font-black text-white mt-1">{node.ram.split(' / ')[0]}</p>
              </div>
              <div className="p-6 text-center">
                <Activity size={16} className="mx-auto text-zinc-600 mb-2" />
                <p className="text-[10px] font-bold text-zinc-500 uppercase">Uptime</p>
                <p className="text-sm font-black text-white mt-1">{node.uptime.split(' ')[0]}</p>
              </div>
            </div>

            {/* Configuration Form */}
            <div className="p-8 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-zinc-600 uppercase flex items-center gap-2">
                    <Globe size={12} /> REST API Port
                  </label>
                  <input type="text" defaultValue="443" className="w-full bg-black border border-zinc-800 p-3 rounded-xl text-sm focus:border-blue-600 outline-none" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-zinc-600 uppercase flex items-center gap-2">
                    <Terminal size={12} /> API Port (TCP)
                  </label>
                  <input type="text" defaultValue="8728" className="w-full bg-black border border-zinc-800 p-3 rounded-xl text-sm focus:border-blue-600 outline-none" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-zinc-600 uppercase flex items-center gap-2">
                  <Lock size={12} /> API Password
                </label>
                <div className="relative">
                  <input type="password" defaultValue="Imama.1909" className="w-full bg-black border border-zinc-800 p-3 rounded-xl text-sm focus:border-blue-600 outline-none pr-12" />
                  <button className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-600 hover:text-white">
                    <ShieldCheck size={18} />
                  </button>
                </div>
              </div>

              <div className="pt-4 flex gap-3">
                <button className="flex-1 bg-white text-black font-black py-4 rounded-2xl text-[10px] uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all shadow-xl">
                  Update Configuration
                </button>
                <button className="bg-zinc-800 text-zinc-400 px-6 rounded-2xl hover:bg-red-500/10 hover:text-red-500 transition-all">
                  <Settings size={20} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* --- SYSTEM LOGS FOOTER --- */}
      <div className="bg-black border border-zinc-800 rounded-3xl p-6">
        <div className="flex items-center justify-between mb-4">
            <h3 className="text-xs font-black uppercase text-zinc-500 tracking-[0.2em] flex items-center gap-2">
                <Terminal size={14} /> Global Connection Logs
            </h3>
            <span className="text-[10px] text-zinc-700 font-mono">ID: SESSION_9921_X</span>
        </div>
        <div className="font-mono text-[11px] space-y-1 text-zinc-500">
            <p><span className="text-blue-700">[SYSTEM]</span> Attempting handshake with Magufuli Station (105.21.160.10)...</p>
            <p><span className="text-green-700">[SUCCESS]</span> REST API Connection Established via Port 443.</p>
            <p><span className="text-blue-700">[SYSTEM]</span> Syncing hotspot profiles from Mabibo Station...</p>
            <p><span className="text-zinc-700">[INFO]</span> Last sync performed at 10:30:08 PM EAT.</p>
        </div>
      </div>

    </div>
  );
}