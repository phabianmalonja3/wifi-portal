'use client';
import React, { useState } from 'react';
import { 
  Plus, Ticket, Download, Printer, Trash2, Filter, QrCode, Copy, Zap, CheckCircle2, Search 
} from 'lucide-react';
import { toast } from "sonner";

// Shadcn UI Imports
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";

const MOCK_VOUCHERS = [
  { id: 1, code: "XJ9-K22", profile: "1 Hour", price: "500/-", status: "Available", created: "2023-10-24" },
  { id: 2, code: "A77-P09", profile: "24 Hours", price: "2,000/-", status: "Available", created: "2023-10-24" },
  { id: 3, code: "B12-M99", profile: "Weekly", price: "10,000/-", status: "Sold", created: "2023-10-23" },
  { id: 4, code: "Z01-Q44", profile: "1 Hour", price: "500/-", status: "Available", created: "2023-10-24" },
];

export default function StaticVouchersPage() {
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = () => {
    setIsGenerating(true);
    // Simulate API delay
    setTimeout(() => {
      setIsGenerating(false);
      toast.success("Batch Generated", {
        description: "New vouchers added to Magufuli Node successfully.",
        icon: <CheckCircle2 className="text-green-500" size={18} />,
      });
    }, 1500);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      {/* --- HEADER --- */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-4xl font-black italic tracking-tighter text-white uppercase">
            Voucher Inventory<span className="text-blue-600">.</span>
          </h1>
          <p className="text-zinc-500 text-sm font-medium uppercase tracking-widest mt-1">
            Manage and Print Access Codes
          </p>
        </div>
        
        <div className="flex gap-3">
          <button className="bg-zinc-900 border border-zinc-800 text-white px-5 py-3 rounded-2xl text-xs font-black transition-all flex items-center gap-2 hover:bg-zinc-800">
            <Printer size={16} /> PRINT ALL
          </button>
          <button className="bg-blue-600 text-white px-6 py-3 rounded-2xl text-xs font-black transition-all flex items-center gap-2 hover:bg-blue-500 shadow-lg shadow-blue-600/20">
            <Plus size={18} /> GENERATE BATCH
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* --- LEFT: SHADCN GENERATOR CONFIG --- */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-[2rem] sticky top-8">
            <h3 className="text-lg font-black text-white mb-6 flex items-center gap-2 uppercase italic">
              <Zap size={18} className="text-blue-500" /> Quick Gen
            </h3>
            
            <div className="space-y-5">
              {/* Profile Select */}
              <div className="space-y-2">
                <label className="text-[10px] font-black text-zinc-500 uppercase ml-1 tracking-widest">Profile</label>
                <Select defaultValue="1h">
                  <SelectTrigger className="w-full bg-black border-zinc-800 h-14 rounded-xl focus:ring-blue-600 transition-all text-zinc-300">
                    <SelectValue placeholder="Select Plan" />
                  </SelectTrigger>
                  <SelectContent className="bg-zinc-950 border-zinc-800 text-white rounded-xl">
                    <SelectItem value="1h">1 Hour (500/-)</SelectItem>
                    <SelectItem value="24h">24 Hours (2,000/-)</SelectItem>
                    <SelectItem value="7d">Weekly (10,000/-)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Quantity Input */}
              <div className="space-y-2">
                <label className="text-[10px] font-black text-zinc-500 uppercase ml-1 tracking-widest">Quantity</label>
                <Input 
                  type="number" 
                  defaultValue="10" 
                  className="w-full bg-black border-zinc-800 h-14 rounded-xl focus-visible:ring-blue-600 transition-all text-white"
                />
              </div>

              {/* Target Node Select */}
              <div className="space-y-2">
                <label className="text-[10px] font-black text-zinc-500 uppercase ml-1 tracking-widest">Target Node</label>
                <Select defaultValue="magufuli">
                  <SelectTrigger className="w-full bg-black border-zinc-800 h-14 rounded-xl focus:ring-blue-600 transition-all text-zinc-300">
                    <SelectValue placeholder="Select Node" />
                  </SelectTrigger>
                  <SelectContent className="bg-zinc-950 border-zinc-800 text-white rounded-xl">
                    <SelectItem value="magufuli">Magufuli Node</SelectItem>
                    <SelectItem value="mabibo">Mabibo Node</SelectItem>
                    <SelectItem value="both">Both Nodes</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <button 
                onClick={handleGenerate}
                disabled={isGenerating}
                className="w-full bg-blue-600 py-4 rounded-xl text-xs font-black uppercase tracking-[0.2em] mt-4 hover:bg-blue-500 transition-all shadow-xl shadow-blue-600/10 disabled:opacity-50"
              >
                {isGenerating ? "Generating..." : "Run Generator"}
              </button>
            </div>
          </div>
        </div>

        {/* --- RIGHT: VOUCHER LIST --- */}
        <div className="lg:col-span-3">
          <div className="bg-zinc-900 border border-zinc-800 rounded-[2.5rem] overflow-hidden">
            <div className="p-6 border-b border-zinc-800 flex justify-between items-center bg-black/20">
               <div className="relative w-64">
                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-600" size={14} />
                 <input type="text" placeholder="Search codes..." className="bg-black border border-zinc-800 text-xs p-2.5 pl-9 rounded-lg w-full outline-none focus:border-zinc-600 text-white" />
               </div>
               <div className="flex gap-2">
                 <button className="p-2.5 bg-black border border-zinc-800 rounded-lg text-zinc-500 hover:text-white"><Filter size={16} /></button>
                 <button className="p-2.5 bg-black border border-zinc-800 rounded-lg text-zinc-500 hover:text-white"><Download size={16} /></button>
               </div>
            </div>

            <table className="w-full text-left">
              <thead className="bg-black/40 text-[10px] uppercase tracking-[0.25em] text-zinc-500 font-black">
                <tr>
                  <th className="p-6">Voucher Details</th>
                  <th className="p-6">Plan / Profile</th>
                  <th className="p-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/50">
                {MOCK_VOUCHERS.map((v) => (
                  <tr key={v.id} className="hover:bg-zinc-800/30 transition-colors group">
                    <td className="p-6">
                      <div className="flex items-center gap-4">
                        <div className="h-12 w-12 bg-white rounded-xl flex items-center justify-center p-1.5 shadow-lg shadow-black">
                           <QrCode className="text-black w-full h-full" />
                        </div>
                        <div>
                          <p className="font-mono font-black text-lg text-white tracking-widest">{v.code}</p>
                          <p className="text-[10px] font-bold text-blue-500 uppercase">{v.status}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-6">
                      <p className="text-white font-bold text-sm">{v.profile}</p>
                      <p className="text-zinc-500 text-xs font-medium tracking-tight">Price: {v.price}</p>
                    </td>
                    <td className="p-6 text-right">
                       <div className="flex justify-end gap-2">
                          <button onClick={() => toast.info("Code copied to clipboard")} className="p-2 text-zinc-600 hover:text-blue-500 transition-colors"><Copy size={18} /></button>
                          <button className="p-2 text-zinc-600 hover:text-white transition-colors"><Printer size={18} /></button>
                          <button className="p-2 text-zinc-600 hover:text-red-500 transition-colors"><Trash2 size={18} /></button>
                       </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}