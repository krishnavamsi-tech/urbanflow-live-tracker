"use client";

import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function DriverPortal() {
  const [busId, setBusId] = useState("");
  const [status, setStatus] = useState("Idle");

  const startTracking = () => {
    if (!busId) {
       alert("Please enter a Registration ID (e.g., B123)");
       return;
    }
    
    if ("geolocation" in navigator) {
      setStatus("Establishing Hardware Link...");
      
      navigator.geolocation.watchPosition((position) => {
        setStatus("Tracking Active - Broadcasting GPS");
        
        const apiBase = process.env.NEXT_PUBLIC_API_URL || `http://${window.location.hostname}:5000`;
        const apiUrl = `${apiBase}/update`;
        console.log(`[Driver] Broadcasting GPS to: ${apiUrl}`);

        fetch(apiUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            bus_id: busId,
            lat: position.coords.latitude,
            lon: position.coords.longitude
          })
        }).catch(err => {
            console.error(`[Driver] Fetch failed for ${apiUrl}:`, err);
            setStatus("API disconnected. Retrying...");
        });
      }, (error) => {
        setStatus(`Sensor Error: ${error.message}`);
      }, {
         enableHighAccuracy: true,
         timeout: 5000,
         maximumAge: 0
      });
    } else {
      setStatus("Geolocation is not supported by this device.");
    }
  };

  // Polling loop to check server status
  
  useEffect(() => {
    const interval = setInterval(() => {
      const apiBase = process.env.NEXT_PUBLIC_API_URL || `http://${window.location.hostname}:5000`;
      fetch(`${apiBase}/get`)
        .then(res => res.json())
        .then(data => {
          console.log("[Driver] Polled Status:", data);
          // Robustness Fix: Handle Dictionary (data[busId]), Array, and Single Update formats
          let isActive = false;
          if (Array.isArray(data)) {
             isActive = data.some(b => b.bus_id === busId);
          } else if (data && data[busId]) {
             isActive = true; // Dictionary match
          } else if (data && (data.lat || data.latitude)) {
             isActive = true; // Single object fallback
          }

          if (isActive) {
             setStatus("Tracking Active");
          } else {
             setStatus("Waiting for data...");
          }
        })
        .catch(err => {
          console.error(`[Driver] Poll Error reaching ${apiBase}/get:`, err);
          if (err instanceof TypeError && err.message === "Failed to fetch") {
            console.warn(`[Driver] Connection refused. Is the Python backend running at ${apiBase}?`);
          }
          setStatus("Waiting for data...");
        });
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <Navbar />
      <main className="flex-grow flex flex-col items-center justify-center bg-surface p-8 min-h-[80vh]">
        <div className="bg-surface-container-lowest p-8 rounded-[2rem] shadow-[0_8px_32px_rgba(0,0,0,0.1)] border border-outline-variant/30 flex flex-col items-center gap-6 max-w-sm w-full relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full pointer-events-none"></div>
          
          <div className="bg-primary/10 p-5 rounded-[1.5rem] text-primary border border-primary/20 shadow-inner">
            <span className="material-symbols-outlined text-[40px]">cell_tower</span>
          </div>
          <div className="text-center">
            <h1 className="font-headline font-extrabold text-2xl text-on-surface">Driver Portal</h1>
            <p className="text-xs text-on-surface-variant font-medium mt-1 uppercase tracking-wider">Live Telemetry Initializer</p>
          </div>
          
          <div className="w-full mt-4">
            <label className="text-[10px] font-bold text-on-surface-variant/80 uppercase tracking-widest mb-1.5 block">Bus Registration ID</label>
            <input 
              type="text" 
              placeholder="e.g. B123" 
              value={busId}
              onChange={(e) => setBusId(e.target.value.toUpperCase())}
              className="w-full bg-surface-container p-4 rounded-xl border border-outline-variant/30 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary font-headline font-bold text-lg text-center"
            />
          </div>

          <button 
            onClick={startTracking}
            className="w-full bg-gradient-primary text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:scale-95 transition-all outline-none"
          >
            Start GPS Broadcast
          </button>
          
          <div className={`mt-2 text-xs font-bold px-4 py-2 rounded-full uppercase tracking-wider text-center flex items-center justify-center gap-2 transition-all ${status.includes('Active') ? 'text-green-600 font-extrabold animate-pulse' : 'bg-surface-variant text-on-surface-variant'}`}>
            {status}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
