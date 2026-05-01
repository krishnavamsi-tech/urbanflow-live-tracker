"use client";
import { useState, useEffect } from "react";

export default function LiveNetworkStatus() {
  const [latency, setLatency] = useState(0);
  const [vehicles, setVehicles] = useState(0);

  useEffect(() => {
    let lastTime = Date.now();
    let isMounted = true;
    
    // Poll the python backend API physically for diagnostic statistics
    const queryAPI = async () => {
      try {
        const start = Date.now();
        const apiBase = process.env.NEXT_PUBLIC_API_URL || `http://${window.location.hostname}:5000`;
        const res = await fetch(`${apiBase}/get`);
        if (res.ok) {
           const data = await res.json();
           if(isMounted) {
               // Robustness Fix: Handle Dictionary, Array, and Single Update formats
               let count = 0;
               if (Array.isArray(data)) {
                  count = data.length;
               } else if (data && (data.lat || data.latitude)) {
                  count = 1;
               } else if (data && typeof data === 'object') {
                  count = Object.keys(data).length;
               }
               setVehicles(count);
                // System latency in milliseconds
                const rttMs = Date.now() - start;
                setLatency(rttMs); 
            }
        }
      } catch (e: any) {
          const apiBase = process.env.NEXT_PUBLIC_API_URL || `http://${window.location.hostname}:5000`;
          console.error(`[NetworkStatus] API request failed to ${apiBase}/get:`, e);
          if (e instanceof TypeError && e.message === "Failed to fetch") {
            console.warn("[NetworkStatus] Connection failed. The backend might be offline.");
          }
          if(isMounted) {
             setVehicles(0);
             setLatency(0); // indicates disconnected
          }
      }
    };
    
    queryAPI(); // initial fetch

    const interval = setInterval(queryAPI, 2000); // match map polling 2s

    return () => {
        isMounted = false;
        clearInterval(interval);
    };
  }, []);

  return (
    <div className="bg-surface-container-lowest rounded-[2rem] p-10 shadow-lg hover:shadow-2xl border border-outline-variant/20 hover:-translate-y-1 transition-all duration-300 flex flex-col gap-6 relative z-10 w-full">
      <div className="flex flex-col gap-2 mb-2">
        <div className="flex items-center gap-4">
            <div className={`w-3 h-3 rounded-full shadow-sm ${latency > 0 ? 'bg-primary animate-pulse' : 'bg-error'}`}></div>
            <span className="font-headline font-semibold text-xl text-on-surface">Live Network Status</span>
        </div>
        <p className="text-xs text-on-surface-variant ml-7">System diagnostics tied directly to Python API.</p>
      </div>
      <div className="space-y-4">
        <div className="flex justify-between items-center p-6 bg-surface-container rounded-xl shadow-inner border border-outline-variant/10">
          <span className="font-body font-medium text-on-surface">Active Vehicles</span>
          <span className="font-headline font-bold text-primary text-3xl">{latency === 0 ? "--" : vehicles}</span>
        </div>
        <div className="flex justify-between items-center p-6 bg-surface-container rounded-xl shadow-inner border border-outline-variant/10">
          <span className="font-body font-medium text-on-surface">API Latency</span>
          <span className="font-headline font-bold text-primary text-3xl">{latency === 0 ? "--" : `${Math.round(latency)}ms`}</span>
        </div>
      </div>
    </div>
  );
}
