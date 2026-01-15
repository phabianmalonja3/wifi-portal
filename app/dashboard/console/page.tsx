'use client';
import React, { useState, useEffect, useRef } from 'react';
import { Terminal, ShieldAlert, Cpu, Activity, Send } from 'lucide-react';

// Mock logs to simulate boot-up
const INITIAL_LOGS = [
  { type: 'sys', text: 'Initializing Terminal Session...' },
  { type: 'sys', text: 'Connecting to Magufuli Node [105.21.160.10]...' },
  { type: 'success', text: 'Authentication successful. Welcome, Admin.' },
  { type: 'info', text: 'Type "/help" for available router commands.' },
];

export default function StaticConsolePage() {
  const [logs, setLogs] = useState(INITIAL_LOGS);
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new logs arrive
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    // Add user command to log
    const newLogs = [...logs, { type: 'user', text: `admin@mikrotik:~$ ${input}` }];
    
    // Simple command simulation
    if (input.toLowerCase() === '/help') {
      newLogs.push({ type: 'info', text: 'Available: /ping, /ip-address-print, /system-resource, /clear' });
    } else if (input.toLowerCase() === '/clear') {
      setLogs([]);
      setInput('');
      return;
    } else {
      newLogs.push({ type: 'sys', text: `Executing: ${input}...` });
      newLogs.push({ type: 'success', text: 'Command executed successfully.' });
    }

    setLogs(newLogs);
    setInput('');
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      
      {/* --- HEADER --- */}
      <div className="flex justify-between items-end mb-4">
        <div>
          <h1 className="text-4xl font-black italic tracking-tighter text-white uppercase">
            System Console<span className="text-blue-600">.</span>
          </h1>
          <p className="text-zinc-500 text-[10px] font-black uppercase tracking-[0.3em] mt-1">
            Direct RouterOS API Access
          </p>
        </div>
        
        <div className="hidden md:flex gap-4">
           <div className="flex items-center gap-2 px-3 py-1 bg-zinc-900 border border-zinc-800 rounded-full">
              <Cpu size={12} className="text-blue-500" />
              <span className="text-[10px] font-bold text-zinc-400">CPU: 14%</span>
           </div>
           <div className="flex items-center gap-2 px-3 py-1 bg-zinc-900 border border-zinc-800 rounded-full">
              <Activity size={12} className="text-green-500" />
              <span className="text-[10px] font-bold text-zinc-400">LATENCY: 12ms</span>
           </div>
        </div>
      </div>

      {/* --- TERMINAL WINDOW --- */}
      <div className="bg-black border border-zinc-800 rounded-[2rem] overflow-hidden shadow-2xl flex flex-col h-[600px]">
        
        {/* Terminal Header */}
        <div className="bg-zinc-950 border-b border-zinc-900 p-4 flex items-center justify-between">
          <div className="flex gap-1.5">
            <div className="h-3 w-3 rounded-full bg-red-500/20 border border-red-500/50"></div>
            <div className="h-3 w-3 rounded-full bg-orange-500/20 border border-orange-500/50"></div>
            <div className="h-3 w-3 rounded-full bg-green-500/20 border border-green-500/50"></div>
          </div>
          <div className="flex items-center gap-2">
            <Terminal size={14} className="text-zinc-600" />
            <span className="text-[10px] font-mono font-bold text-zinc-500 uppercase tracking-widest">ttyS0 - 105.21.160.10</span>
          </div>
          <div className="w-10"></div>
        </div>

        {/* Terminal Output */}
        <div 
          ref={scrollRef}
          className="flex-1 p-6 font-mono text-sm overflow-y-auto space-y-1 selection:bg-blue-600/30"
        >
          {logs.map((log, i) => (
            <div key={i} className={`
              ${log.type === 'user' ? 'text-white font-bold mb-2' : ''}
              ${log.type === 'sys' ? 'text-zinc-500' : ''}
              ${log.type === 'success' ? 'text-green-500' : ''}
              ${log.type === 'info' ? 'text-blue-400' : ''}
            `}>
              {log.text}
            </div>
          ))}
          <div className="h-2 w-2 bg-blue-500 animate-pulse inline-block ml-1"></div>
        </div>

        {/* Terminal Input Area */}
        <form 
          onSubmit={handleCommand}
          className="p-4 bg-zinc-950 border-t border-zinc-900 flex items-center gap-4"
        >
          <span className="text-blue-500 font-mono font-bold ml-2">❯</span>
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter RouterOS command..."
            className="flex-1 bg-transparent border-none outline-none font-mono text-blue-100 placeholder:text-zinc-800"
            autoFocus
          />
          <button type="submit" className="text-zinc-600 hover:text-white transition-colors">
            <Send size={18} />
          </button>
        </form>
      </div>

      {/* --- WARNING FOOTER --- */}
      <div className="bg-orange-500/5 border border-orange-500/20 p-4 rounded-2xl flex items-center gap-4">
        <ShieldAlert className="text-orange-500 shrink-0" size={20} />
        <p className="text-[10px] text-orange-200/50 uppercase font-bold leading-relaxed">
          Warning: Terminal commands are executed with Superuser privileges. 
          Incorrect commands may cause network downtime at Magufuli/Mabibo stations.
        </p>
      </div>
    </div>
  );
}