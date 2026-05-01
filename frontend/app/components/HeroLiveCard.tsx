"use client";
import { useState, useEffect } from "react";

export default function HeroLiveCard() {
  const [eta, setEta] = useState(6);
  const [lastUpdated, setLastUpdated] = useState("");

  useEffect(() => {
    // Keep it realistic with a clock syncing
    const updateTime = () => {
      const now = new Date();
      setLastUpdated(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    
    updateTime();

    const interval = setInterval(() => {
      updateTime();
      setEta(prev => {
         // Cycle ETA around for dynamic feeling
         if(prev <= 1) return 6;
         // Mostly hold steady, occasionally drop
         return Math.random() > 0.5 ? prev - 1 : prev;
      });
    }, 8000); 

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute bottom-8 left-8 right-8 bg-white/80 backdrop-blur-3xl rounded-[1.5rem] p-6 shadow-[0_12px_40px_rgba(0,0,0,0.12)] border border-white/50 transition-all duration-300">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        
        <div className="flex items-center gap-4">
          <div className="bg-[#0056b3]/10 p-4 rounded-2xl text-[#0056b3] border border-[#0056b3]/20 shadow-inner">
            <span className="material-symbols-outlined text-3xl">directions_bus</span>
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-3">
                <span className="font-headline font-extrabold text-2xl text-on-surface">Bus ID: B123</span>
                <span className="text-primary text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider border border-primary/20 bg-primary/5">On Route</span>
            </div>
            <span className="font-body text-sm text-on-surface-variant flex items-center gap-1.5 mt-1 font-semibold">
              <span className="material-symbols-outlined text-[#0056b3] text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>location_on</span>
              Next Stop: Kuragallu
            </span>
          </div>
        </div>

        <div className="hidden md:block w-px h-16 bg-gradient-to-b from-transparent via-outline-variant/40 to-transparent"></div>

        <div className="flex flex-col items-end pr-2">
          <p className="font-body text-[10px] uppercase tracking-widest text-[#555f6b] font-bold mb-1">Live ETA</p>
          <div className="flex items-baseline gap-1.5 bg-primary/5 px-4 py-1.5 rounded-full border border-primary/10">
            <span className="font-headline font-extrabold text-3xl text-primary">{eta}</span>
            <span className="font-headline font-bold text-lg text-primary">min</span>
          </div>
          <span className="font-body text-[10px] text-gray-500 mt-2 font-medium flex items-center gap-1">
             <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse shadow-sm"></span>
             Last updated: <span className="font-bold text-on-surface-variant">{lastUpdated}</span>
          </span>
        </div>

      </div>
    </div>
  );
}
