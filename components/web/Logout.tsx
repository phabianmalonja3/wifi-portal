'use client';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { LogOut, ShieldAlert } from "lucide-react";
import { toast } from "sonner";

export function SidebarFooter() {
  const handleLogout = () => {
    // Logic to clear session/cookies
    toast.success("Logout success")
    window.location.href = "/login";
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <button className="w-full flex items-center gap-3 px-4 py-3 text-zinc-500 hover:text-red-500 hover:bg-red-500/10 rounded-xl transition-all font-bold text-sm group outline-none">
          <LogOut size={18} className="group-hover:translate-x-1 transition-transform" />
          Logout Session
        </button>
      </AlertDialogTrigger>

      <AlertDialogContent className="bg-zinc-950 border-zinc-800 rounded-[2rem] max-w-[380px] p-8 shadow-2xl">
        <AlertDialogHeader className="flex flex-col items-center text-center">
          <div className="h-20 w-20 bg-red-500/10 rounded-full flex items-center justify-center mb-6">
            <ShieldAlert className="text-red-500" size={40} />
          </div>
          <AlertDialogTitle className="text-2xl font-black italic tracking-tighter text-white uppercase">
            End Session?
          </AlertDialogTitle>
          <AlertDialogDescription className="text-zinc-500 text-sm leading-relaxed">
            You are about to sign out of the <span className="text-zinc-300 font-bold">Voucher.Gen</span> dashboard. All active node monitoring sessions will be closed.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter className="mt-8 flex flex-col sm:flex-col gap-3">
          <AlertDialogAction 
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-500 text-white font-black py-7 rounded-2xl w-full uppercase tracking-[0.2em] transition-all border-none"
          >
            Confirm Logout
          </AlertDialogAction>
          <AlertDialogCancel className="bg-transparent border-none text-zinc-600 hover:text-white hover:bg-zinc-900 font-bold py-4 rounded-2xl w-full transition-all">
            Dismiss
          </AlertDialogCancel>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}