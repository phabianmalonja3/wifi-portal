'use client';
import { useSearchParams } from 'next/navigation';
import { 
  Carousel, 
  CarouselContent, 
  CarouselItem, 
  CarouselNext, 
  CarouselPrevious 
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay"; // Optional: for auto-sliding

const ADS = [
  { title: "Weekly Mega", price: "10,000/-", desc: "Best for heavy streamers" },
  { title: "Daily Special", price: "2,000/-", desc: "Unlimited for 24 hours" },
  { title: "Social Bundle", price: "500/-", desc: "1 Hour fast access" },
];

export default function WifiLoginPage() {
  const searchParams = useSearchParams();
  const linkLogin = searchParams.get('link-login');
  const dst = searchParams.get('link-orig');
  const error = searchParams.get('error');

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex items-center justify-center p-4 font-sans">
      <div className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-3xl shadow-2xl overflow-hidden">
        
        {/* --- SHADCN CAROUSEL (TOP SLIDER) --- */}
        <div className="bg-zinc-800/50 border-b border-zinc-700">
          <Carousel 
            plugins={[Autoplay({ delay: 4000 })]} 
            className="w-full"
          >
            <CarouselContent>
              {ADS.map((ad, index) => (
                <CarouselItem key={index} className="p-6 text-center">
                  <span className="text-blue-500 text-[10px] font-bold uppercase tracking-widest">Hot Offer</span>
                  <h3 className="text-xl font-black mt-1">{ad.title} @ {ad.price}</h3>
                  <p className="text-zinc-500 text-xs mt-1">{ad.desc}</p>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>

        <div className="p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-black italic tracking-tighter">
              VOUCHER<span className="text-blue-600">.</span>NET
            </h1>
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500/50 text-red-500 p-3 rounded-xl text-xs mb-6 text-center">
              Invalid Voucher Code. Please try again.
            </div>
          )}

          <form action={linkLogin || '#'} method="POST" className="space-y-4">
            <input type="hidden" name="dst" value={dst || ''} />
            
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase text-zinc-500 ml-1">
                Enter Voucher Code
              </label>
              <input 
                name="username" 
                type="text" 
                placeholder="X1-Z9-44"
                className="w-full bg-black border border-zinc-800 p-4 rounded-2xl focus:outline-none focus:border-blue-600 text-center text-2xl font-mono uppercase transition-all"
                required
              />
            </div>

            <input name="password" type="hidden" value="" />

            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-2xl transition-all uppercase tracking-widest shadow-lg shadow-blue-900/20">
              Activate Access
            </button>
          </form>

          {/* Footer Stations */}
          <div className="mt-8 flex justify-center gap-6 text-[9px] text-zinc-600 font-bold uppercase">
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 bg-green-500 rounded-full animate-pulse"></span>
                Magufuli Node
              </div>
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 bg-green-500 rounded-full animate-pulse"></span>
                Mabibo Node
              </div>
          </div>
        </div>
      </div>
    </div>
  );
}