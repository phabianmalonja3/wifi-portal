'use client';
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity, Users, Ticket, Wifi } from "lucide-react";

export default function AdminDashboard() {
  
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white p-6 md:p-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <div>
          <h1 className="text-4xl font-black tracking-tighter italic">DASHBOARD<span className="text-blue-600">.</span></h1>
          <p className="text-zinc-500 text-sm">Real-time network monitoring & voucher control.</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-6 py-3 rounded-2xl transition-all shadow-lg shadow-blue-600/20">
          + Generate Vouchers
        </button>
      </div>

      {/* --- QUICK STATS --- */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <StatCard title="Active Users" value="124" icon={<Users className="text-blue-500" />} trend="+12% from last hour" />
        <StatCard title="Vouchers Sold" value="1,402" icon={<Ticket className="text-purple-500" />} trend="Total this month" />
        <StatCard title="Network Load" value="45 Mbps" icon={<Activity className="text-green-500" />} trend="Stable" />
        <StatCard title="Nodes Online" value="2 / 2" icon={<Wifi className="text-orange-500" />} trend="Magufuli & Mabibo" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* --- NODE STATUS SECTION --- */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <span className="h-2 w-2 bg-blue-600 rounded-full animate-pulse"></span>
            Node Status
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            <NodeCard name="Magufuli Station" ip="105.21.160.10" users={78} uptime="12d 4h" color="border-blue-500/30" />
            <NodeCard name="Mabibo Station" ip="154.73.65.30" users={46} uptime="5d 22h" color="border-purple-500/30" />
          </div>

          {/* --- RECENT SESSIONS TABLE --- */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden">
            <div className="p-6 border-b border-zinc-800">
              <h3 className="font-bold">Recent Connections</h3>
            </div>
            <table className="w-full text-left text-sm">
              <thead className="bg-black/50 text-zinc-500 uppercase text-[10px] tracking-widest">
                <tr>
                  <th className="p-4">User</th>
                  <th className="p-4">Node</th>
                  <th className="p-4">Duration</th>
                  <th className="p-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800">
                <TableRow user="user-x92" node="Magufuli" time="45m left" status="Active" />
                <TableRow user="user-p44" node="Mabibo" time="2h left" status="Active" />
                <TableRow user="user-a10" node="Magufuli" time="Expired" status="Offline" />
              </tbody>
            </table>
          </div>
        </div>

        {/* --- ACTIONS SIDEBAR --- */}
        <div className="space-y-6">
          <h2 className="text-xl font-bold">Quick Actions</h2>
          <div className="bg-gradient-to-br from-blue-600 to-blue-800 p-6 rounded-3xl shadow-xl">
            <h3 className="font-bold text-white mb-2">Voucher Batch</h3>
            <p className="text-blue-100 text-xs mb-4">Create 50 vouchers for Magufuli Station instantly.</p>
            <button className="w-full bg-black text-white py-3 rounded-xl font-bold hover:bg-zinc-900 transition-all">
              Run Script
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- SUB-COMPONENTS ---

function StatCard({ title, value, icon, trend }: any) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl">
      <div className="flex justify-between items-start mb-4">
        <div className="p-2 bg-black rounded-xl">{icon}</div>
      </div>
      <p className="text-zinc-500 text-xs uppercase font-bold tracking-widest">{title}</p>
      <h3 className="text-3xl font-black mt-1">{value}</h3>
      <p className="text-zinc-600 text-[10px] mt-2 font-medium">{trend}</p>
    </div>
  );
}

function NodeCard({ name, ip, users, uptime, color }: any) {
  return (
    <div className={`bg-zinc-900 border ${color} p-6 rounded-3xl relative overflow-hidden group`}>
      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
        <Wifi size={80} />
      </div>
      <h3 className="text-lg font-bold mb-1">{name}</h3>
      <p className="text-zinc-500 text-xs font-mono mb-6">{ip}</p>
      <div className="flex justify-between items-end">
        <div>
          <p className="text-[10px] text-zinc-500 uppercase font-bold">Users</p>
          <p className="text-xl font-black">{users}</p>
        </div>
        <div className="text-right">
          <p className="text-[10px] text-zinc-500 uppercase font-bold">Uptime</p>
          <p className="text-sm font-bold text-zinc-300">{uptime}</p>
        </div>
      </div>
    </div>
  );
}

function TableRow({ user, node, time, status }: any) {
  return (
    <tr className="hover:bg-zinc-800/30 transition-colors">
      <td className="p-4 font-mono font-bold text-blue-400">{user}</td>
      <td className="p-4 text-zinc-400">{node}</td>
      <td className="p-4 text-zinc-400">{time}</td>
      <td className="p-4">
        <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${status === 'Active' ? 'bg-green-500/10 text-green-500' : 'bg-zinc-800 text-zinc-500'}`}>
          {status}
        </span>
      </td>
    </tr>
  );
}