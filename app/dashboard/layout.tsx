'use client';
import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { gsap } from 'gsap';
import { 
  LayoutDashboard, 
  Ticket, 
  Users, 
  Settings, 
  Radio, 
  LogOut,
  ChevronRight
} from "lucide-react";
import { SidebarFooter } from '@/components/web/Logout';


const MENU_ITEMS = [
  { name: 'Overview', icon: <LayoutDashboard size={20} />, href: '/dashboard' },
  { name: 'Generate Vouchers', icon: <Ticket size={20} />, href: '/dashboard/vouchers' },
  { name: 'Active Users', icon: <Users size={20} />, href: '/dashboard/users' },
  { name: 'Node Config', icon: <Radio size={20} />, href: '/dashboard/nodes' },
  { name: 'Settings', icon: <Settings size={20} />, href: '/dashboard/settings' },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const sidebarRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(sidebarRef.current, 
      { x: -100, opacity: 0 }, 
      { x: 0, opacity: 1, duration: 0.6, ease: "power3.out" }
    );
  }, []);

  return (
    <div className="flex min-h-screen bg-[#0a0a0a] text-zinc-400">
      
      {/* --- SIDEBAR --- */}
      <aside 
        ref={sidebarRef}
        className="w-72 border-r border-zinc-800 bg-zinc-950 flex flex-col fixed h-full z-50"
      >
        {/* Logo Section */}
        <div className="p-8">
          <h1 className="text-2xl font-black italic tracking-tighter text-white">
            VOUCHER<span className="text-blue-600">.</span>GEN
          </h1>
          <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest mt-1">
            Network Admin v2.0
          </p>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-4 space-y-2">
          {MENU_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link 
                key={item.name} 
                href={item.href}
                className={`flex items-center justify-between px-4 py-3 rounded-xl transition-all group ${
                  isActive 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' 
                  : 'hover:bg-zinc-900 hover:text-zinc-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  {item.icon}
                  <span className="text-sm font-bold tracking-tight">{item.name}</span>
                </div>
                {isActive && <ChevronRight size={14} className="opacity-50" />}
              </Link>
            );
          })}
        </nav>

        {/* Footer / User Profile */}
      
          <SidebarFooter />
       
      </aside>

      {/* --- MAIN CONTENT AREA --- */}
      <main className="flex-1 ml-72 p-8">
        <div className="max-w-6xl mx-auto">
          {children}
        </div>
      </main>

    </div>
  );
}