'use client';
import React, { useState } from 'react';
import { 
  User, 
  Shield, 
  Bell, 
  CreditCard, 
  Smartphone, 
  Globe, 
  Save,
  Trash2,
  Key
} from 'lucide-react';

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('account');

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-2 duration-500">
      
      {/* --- HEADER --- */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-black italic tracking-tighter text-white uppercase">
            Settings<span className="text-blue-600">.</span>
          </h1>
          <p className="text-zinc-500 text-sm font-medium uppercase tracking-widest mt-1">
            Application Preferences & Security
          </p>
        </div>
        <button className="bg-blue-600 text-white px-6 py-3 rounded-2xl text-xs font-black transition-all flex items-center gap-2 hover:bg-blue-500 shadow-lg shadow-blue-600/20">
          <Save size={18} />
          SAVE CHANGES
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* --- SIDE NAVIGATION --- */}
        <aside className="w-full lg:w-64 space-y-2">
          <TabButton 
            active={activeTab === 'account'} 
            onClick={() => setActiveTab('account')} 
            icon={<User size={18}/>} 
            label="Admin Profile" 
          />
          <TabButton 
            active={activeTab === 'pricing'} 
            onClick={() => setActiveTab('pricing')} 
            icon={<CreditCard size={18}/>} 
            label="Voucher Pricing" 
          />
          <TabButton 
            active={activeTab === 'security'} 
            onClick={() => setActiveTab('security')} 
            icon={<Shield size={18}/>} 
            label="Security" 
          />
          <TabButton 
            active={activeTab === 'notifications'} 
            onClick={() => setActiveTab('notifications')} 
            icon={<Bell size={18}/>} 
            label="Alerts" 
          />
        </aside>

        {/* --- MAIN CONTENT AREA --- */}
        <div className="flex-1 bg-zinc-900/50 border border-zinc-800 rounded-[2.5rem] p-8">
          
          {activeTab === 'account' && (
            <div className="space-y-8 animate-in fade-in duration-300">
              <h2 className="text-2xl font-black italic text-white uppercase tracking-tighter">Admin Profile</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Full Name</label>
                  <input type="text" defaultValue="Admin Master" className="w-full bg-black border border-zinc-800 p-4 rounded-2xl text-sm focus:border-blue-600 outline-none transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Email Address</label>
                  <input type="email" defaultValue="admin@magufuli.net" className="w-full bg-black border border-zinc-800 p-4 rounded-2xl text-sm focus:border-blue-600 outline-none transition-all" />
                </div>
              </div>

              <div className="p-6 bg-blue-600/5 border border-blue-600/20 rounded-3xl flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-blue-500">Super Admin Privileges</h4>
                  <p className="text-xs text-zinc-500">You have full access to both Magufuli and Mabibo nodes.</p>
                </div>
                <div className="h-10 w-10 bg-blue-600 rounded-xl flex items-center justify-center text-white">
                    <Shield size={20} />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'pricing' && (
            <div className="space-y-8 animate-in fade-in duration-300">
              <h2 className="text-2xl font-black italic text-white uppercase tracking-tighter">Hotspot Pricing</h2>
              <p className="text-sm text-zinc-500 -mt-6">Set the prices that appear on the customer portal.</p>
              
              <div className="space-y-4">
                <PriceItem label="1 Hour Access" price="500/-" />
                <PriceItem label="24 Hours Access" price="2,000/-" />
                <PriceItem label="Weekly Access" price="10,000/-" />
              </div>

              <button className="text-blue-500 text-xs font-black uppercase tracking-widest hover:underline flex items-center gap-2">
                <PlusIcon size={14} /> Add New Price Tier
              </button>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="space-y-8 animate-in fade-in duration-300">
               <h2 className="text-2xl font-black italic text-white uppercase tracking-tighter">Security & Access</h2>
               
               <div className="space-y-6">
                 <div className="p-6 bg-black border border-zinc-800 rounded-3xl flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Key className="text-zinc-600" />
                        <div>
                            <p className="font-bold text-white">Change Password</p>
                            <p className="text-[10px] text-zinc-600 uppercase">Update your dashboard login</p>
                        </div>
                    </div>
                    <button className="px-4 py-2 bg-zinc-800 text-[10px] font-black rounded-lg hover:bg-zinc-700 uppercase">Update</button>
                 </div>

                 <div className="p-6 bg-black border border-zinc-800 rounded-3xl flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Smartphone className="text-zinc-600" />
                        <div>
                            <p className="font-bold text-white">Two-Factor Auth</p>
                            <p className="text-[10px] text-zinc-600 uppercase">Currently Disabled</p>
                        </div>
                    </div>
                    <div className="h-6 w-12 bg-zinc-800 rounded-full relative">
                        <div className="h-4 w-4 bg-zinc-500 rounded-full absolute top-1 left-1"></div>
                    </div>
                 </div>
               </div>
            </div>
          )}

        </div>
      </div>

      {/* --- DANGER ZONE --- */}
      <div className="p-8 border border-red-900/30 bg-red-900/5 rounded-[2.5rem] flex items-center justify-between">
        <div>
            <h3 className="text-lg font-black text-red-500 italic uppercase">Danger Zone</h3>
            <p className="text-xs text-zinc-600">Flush all active sessions and reset both node configurations.</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-3 bg-red-900/20 text-red-500 border border-red-900/50 rounded-2xl font-black text-xs hover:bg-red-500 hover:text-white transition-all">
            <Trash2 size={16} />
            WIPE ALL DATA
        </button>
      </div>

    </div>
  );
}

// --- REUSABLE COMPONENTS ---

function TabButton({ active, onClick, icon, label }: any) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all font-bold text-sm ${
        active 
        ? 'bg-blue-600 text-white shadow-xl shadow-blue-600/20' 
        : 'text-zinc-500 hover:bg-zinc-900 hover:text-zinc-300'
      }`}
    >
      {icon}
      {label}
    </button>
  );
}

function PriceItem({ label, price }: any) {
  return (
    <div className="flex items-center gap-4 p-4 bg-black rounded-2xl border border-zinc-800 group hover:border-zinc-700 transition-all">
      <div className="flex-1">
        <p className="text-[10px] font-black text-zinc-600 uppercase tracking-widest">{label}</p>
        <input type="text" defaultValue={price} className="bg-transparent text-white font-black text-xl outline-none w-full" />
      </div>
      <button className="p-2 text-zinc-700 hover:text-red-500 transition-colors">
        <Trash2 size={18} />
      </button>
    </div>
  );
}

function PlusIcon({size}: any) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14m-7-7v14"/></svg>;
}