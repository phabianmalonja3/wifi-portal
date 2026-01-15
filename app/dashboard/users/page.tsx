'use client';
import React, { useState } from 'react';
import { 
  Search, 
  RefreshCw, 
  XCircle, 
  Clock, 
  Wifi, 
  Database, 
  Monitor,
  ArrowUpRight
} from 'lucide-react';

// MOCK DATA - Representing what comes from Magufuli & Mabibo Nodes
const MOCK_USERS = [
  { id: 1, user: "XJ9-K22", node: "Magufuli", ip: "192.168.88.254", mac: "DC:2C:26:E1:11:01", uptime: "02:45:10", traffic: "1.2 GB" },
  { id: 2, user: "A77-P09", node: "Mabibo", ip: "192.168.89.120", mac: "74:DA:38:4B:92:88", uptime: "00:15:22", traffic: "240 MB" },
  { id: 3, user: "B12-M99", node: "Magufuli", ip: "192.168.88.210", mac: "BC:D1:1F:A2:33:90", uptime: "12:01:05", traffic: "4.5 GB" },
  { id: 4, user: "Z01-Q44", node: "Mabibo", ip: "192.168.89.045", mac: "AA:BB:CC:DD:EE:FF", uptime: "05:20:00", traffic: "890 MB" },
  { id: 5, user: "K88-L11", node: "Magufuli", ip: "192.168.88.199", mac: "12:34:56:78:90:AB", uptime: "01:10:45", traffic: "150 MB" },
];

export default function StaticUsersPage() {
  const [search, setSearch] = useState('');

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      
      {/* --- PAGE HEADER --- */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-4xl font-black italic tracking-tighter text-white">
            ACTIVE SESSIONS<span className="text-blue-600">.</span>
          </h1>
          <p className="text-zinc-500 text-sm font-medium uppercase tracking-widest mt-1">
            Real-time Monitoring: 5 Users Online
          </p>
        </div>
        
        <div className="flex gap-3">
          <div className="bg-zinc-900 border border-zinc-800 px-4 py-2 rounded-2xl flex items-center gap-2">
            <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-[10px] font-bold text-zinc-400 uppercase">System Live</span>
          </div>
          <button className="bg-white text-black hover:bg-blue-500 hover:text-white px-5 py-2 rounded-2xl text-sm font-black transition-all flex items-center gap-2">
            <RefreshCw size={16} />
            REFRESH
          </button>
        </div>
      </div>

      {/* --- FILTER BAR --- */}
      <div className="relative group">
        <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-zinc-600 group-focus-within:text-blue-500 transition-colors" size={20} />
        <input 
          type="text" 
          placeholder="Filter by Voucher, IP, or MAC Address..."
          className="w-full bg-zinc-900/50 border border-zinc-800 p-5 pl-14 rounded-3xl focus:outline-none focus:border-blue-600/50 focus:bg-zinc-900 transition-all text-sm placeholder:text-zinc-700"
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* --- USERS TABLE --- */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-[32px] overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-black/40 text-[10px] uppercase tracking-[0.25em] text-zinc-500 font-black border-b border-zinc-800">
              <tr>
                <th className="p-6">Voucher ID</th>
                <th className="p-6">Node</th>
                <th className="p-6">Network Info</th>
                <th className="p-6">Usage</th>
                <th className="p-6 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/50">
              {MOCK_USERS.map((user) => (
                <tr key={user.id} className="hover:bg-blue-600/[0.03] transition-colors group">
                  
                  {/* Voucher Column */}
                  <td className="p-6">
                    <div className="flex items-center gap-4">
                      <div className={`h-10 w-10 rounded-xl flex items-center justify-center font-black text-xs ${user.node === 'Magufuli' ? 'bg-blue-600/10 text-blue-500' : 'bg-purple-600/10 text-purple-500'}`}>
                        {user.user.substring(0, 2)}
                      </div>
                      <div>
                        <span className="font-mono font-bold text-lg text-white block">{user.user}</span>
                        <span className="text-[10px] text-zinc-600 uppercase font-bold tracking-tighter">Verified Session</span>
                      </div>
                    </div>
                  </td>

                  {/* Node Column */}
                  <td className="p-6">
                    <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border ${user.node === 'Magufuli' ? 'border-blue-500/20 bg-blue-500/5 text-blue-400' : 'border-purple-500/20 bg-purple-500/5 text-purple-400'}`}>
                      <Wifi size={12} />
                      <span className="text-[10px] font-black uppercase tracking-wider">{user.node}</span>
                    </div>
                  </td>

                  {/* Network Info Column */}
                  <td className="p-6 text-zinc-400">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2 text-sm font-mono">
                        <Monitor size={14} className="text-zinc-600" />
                        {user.ip}
                      </div>
                      <div className="text-[10px] text-zinc-600 font-mono tracking-tighter">MAC: {user.mac}</div>
                    </div>
                  </td>

                  {/* Uptime/Usage Column */}
                  <td className="p-6">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2 text-zinc-300 text-sm font-bold">
                        <Clock size={14} className="text-blue-500" />
                        {user.uptime}
                      </div>
                      <div className="flex items-center gap-2 text-[10px] text-zinc-600 font-bold uppercase">
                        <Database size={12} />
                        {user.traffic} Consumed
                      </div>
                    </div>
                  </td>

                  {/* Action Column */}
                  <td className="p-6 text-right">
                    <button className="bg-zinc-800 p-3 rounded-xl hover:bg-red-500/10 hover:text-red-500 transition-all group">
                      <XCircle size={20} className="opacity-50 group-hover:opacity-100" />
                    </button>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Table Footer */}
        <div className="p-6 bg-black/20 border-t border-zinc-800 flex justify-between items-center">
            <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest">
                Showing {MOCK_USERS.length} active sessions across cluster
            </p>
            <div className="flex gap-2 text-xs font-bold text-blue-500 cursor-pointer hover:underline items-center">
                View Full Logs <ArrowUpRight size={14} />
            </div>
        </div>
      </div>

    </div>
  );
}