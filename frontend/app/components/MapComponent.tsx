"use client";

import { useEffect, useState, useRef } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap, Polyline } from "react-leaflet";
import L from "leaflet";

let busIcon: any;
let destIcon: any;
let userIcon: any;

if (typeof window !== "undefined") {
  // Blue Bus Marker
  busIcon = new L.Icon({
    iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png",
    shadowUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
  });
  
  // Red Destination Marker
  destIcon = new L.Icon({
    iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png",
    shadowUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
  });

  // Pulsing Blue Dot for User
  userIcon = L.divIcon({
    className: 'user-location-marker',
    html: '<div class="pulsing-dot-container"><div class="pulsing-dot-core"></div><div class="pulsing-dot-halo"></div></div>',
    iconSize: [20, 20],
    iconAnchor: [10, 10]
  });
}

function BusMarker({ id, position, route, icon, color, isOffline }: { id: string, position: [number, number], route: [number, number][], icon: any, color: string, isOffline: boolean }) {
  const markerRef = useRef<L.Marker>(null);
  const prevPosition = useRef<[number, number]>(position);

  useEffect(() => {
    if (!markerRef.current || isOffline) return;
    
    const marker = markerRef.current;
    if (prevPosition.current[0] === position[0] && prevPosition.current[1] === position[1]) return;

    let startTime: number | null = null;
    const duration = 2500; // Animate over fetch interval
    let animationFrameId: number;

    const animateMarker = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);

      const currentLat = prevPosition.current[0] + (position[0] - prevPosition.current[0]) * progress;
      const currentLng = prevPosition.current[1] + (position[1] - prevPosition.current[1]) * progress;

      marker.setLatLng([currentLat, currentLng]);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animateMarker);
      } else {
        prevPosition.current = position;
      }
    };

    animationFrameId = requestAnimationFrame(animateMarker);
    return () => cancelAnimationFrame(animationFrameId);
  }, [position, isOffline]);

  return (
    <>
      <Marker position={prevPosition.current} icon={icon} ref={markerRef}>
        <Popup>
          <div className="font-body font-semibold">Bus {id}</div>
          <div className="text-xs text-gray-500">{isOffline ? "No data available" : "Live GPS Location"}</div>
        </Popup>
      </Marker>
    </>
  );
}

function MapViewController({ activeBuses }: { activeBuses: any[] }) {
  const map = useMap();
  useEffect(() => {
    // Keep map centered on the first active bus dynamically
    if (activeBuses.length > 0) {
       map.setView([activeBuses[0].lat, activeBuses[0].lon], map.getZoom(), { animate: true });
    }
  }, [activeBuses, map]);
  return null;
}

export default function MapComponent() {
  const [source, setSource] = useState<"bus_device" | "smartphone">("bus_device");
  const [connState, setConnState] = useState<"connecting" | "connected">("connecting");
  const [activeBuses, setActiveBuses] = useState<any[]>([]);
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null);

  // Bus Destination Mapping (Precise Real-World Coordinates)
  const BUS_DESTINATIONS: Record<string, { pos: [number, number]; name: string }> = {
    "B123": { pos: [16.4544, 80.5250], name: "Kuragallu" },
    "B124": { pos: [16.4346, 80.5662], name: "Mangalagiri" }
  };
  const DEFAULT_DEST: { pos: [number, number]; name: string } = { pos: [16.4544, 80.5250], name: "Kuragallu" };

  // Customer/User Location Tracking
  useEffect(() => {
    if ("geolocation" in navigator) {
      const watcher = navigator.geolocation.watchPosition((pos) => {
        setUserLocation([pos.coords.latitude, pos.coords.longitude]);
      }, (err) => {
        console.warn("User Location Error:", err.message);
      }, { enableHighAccuracy: true });
      return () => navigator.geolocation.clearWatch(watcher);
    }
  }, []);

  useEffect(() => {
    const t = setTimeout(() => {
      setConnState("connected");
    }, 2500);
    return () => clearTimeout(t);
  }, []);

  // REAL API GPS Fetch loop
  useEffect(() => {
    const interval = setInterval(async () => {
      if (connState === "connected") {
        const apiBase = process.env.NEXT_PUBLIC_API_URL || `http://${window.location.hostname}:5000`;
        const apiUrl = `${apiBase}/get`;
        try {
           const res = await fetch(apiUrl);
           if (res.ok) {
             const data = await res.json();
             
             // Robustness Fix: Handle Dictionary (Object), Array, and Single Update formats
             let normalizedData = [];
             if (Array.isArray(data)) {
                normalizedData = data;
             } else if (data && (data.lat || data.latitude)) {
                normalizedData = [data]; // Single object telemetry
             } else if (data && typeof data === 'object') {
                normalizedData = Object.values(data); // Dictionary of buses
             }
             
             setActiveBuses(normalizedData);
           } else {
             console.error(`[Map] API responded with status ${res.status}: ${res.statusText}`);
           }
        } catch(e) {
           console.error(`[Map] CRITICAL FETCH ERROR for ${apiUrl}:`, e);
           // Optional: Log if it's likely a CORS or Connection issue
           if (e instanceof TypeError && e.message === "Failed to fetch") {
              console.warn(`[Map] Is the backend running at ${apiBase}? Check if Flask is active on port 5000.`);
           }
        }
      }
    }, 2000); // 2 second high-frequency hardware poll
    return () => clearInterval(interval);
  }, [connState]);

  const isOffline = false;
  
  const getRouteInfo = (pos: [number, number], dest: [number, number]) => {
    if (isOffline) {
      return { etaStr: "No data available", status: "Offline", speedKmh: "--" };
    }

    let distance = 0;
    if (typeof window !== "undefined") {
      distance = L.latLng(pos[0], pos[1]).distanceTo(L.latLng(dest[0], dest[1]));
    }
    const speedMS = 5;
    const speedKmh = 18; 
    const etaSeconds = distance / speedMS;
    
    let etaStr = "Arrived";
    let status = "Arrived";

    if (distance > 30) {
      if (etaSeconds > 60) {
        etaStr = `${Math.ceil(etaSeconds / 60)} mins`;
        status = "On Route";
      } else {
        etaStr = `${Math.ceil(etaSeconds)} secs`;
        status = "Arriving";
      }
    }

    return { etaStr, status, speedKmh };
  };

  return (
    <div className="relative w-full h-full">
      {/* Connecting Overlay */}
      {connState === "connecting" && (
        <div className="absolute inset-0 z-[2000] bg-surface/60 backdrop-blur-md flex flex-col items-center justify-center transition-all duration-300">
          <div className="bg-white/90 p-8 rounded-[32px] shadow-2xl border border-white/50 flex flex-col items-center gap-6">
            <svg className="animate-spin h-10 w-10 text-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <p className="font-headline font-extrabold text-xl text-on-surface">Connecting to server…</p>
            <p className="font-body text-sm text-on-surface-variant">Establishing secure GPS telemetry link.</p>
          </div>
        </div>
      )}


      {/* No Active GPS signal Alert */}
      {(connState === "connected" && activeBuses.length === 0) && (
        <div className="absolute top-5 left-1/2 -translate-x-1/2 z-[1000] bg-orange-500/90 backdrop-blur-md px-6 py-3 rounded-full shadow-lg border border-orange-500 flex items-center gap-3 animate-pulse">
           <span className="material-symbols-outlined text-white">warning</span>
           <span className="font-bold text-white text-sm">Waiting for hardware GPS input from drivers...</span>
        </div>
      )}

      <MapContainer 
        center={[16.4400, 80.5400]} // Centered between Kuragallu and Mangalagiri
        zoom={14} 
        style={{ height: '100%', width: '100%' }}
        zoomControl={false}
      >
        <MapViewController activeBuses={activeBuses} />
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url={isOffline ? "https://{s}.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}{r}.png" : "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"}
        />
        
        {/* All Fleet Destinations (Always Visible) */}
        {Object.entries(BUS_DESTINATIONS).map(([id, dest]) => (
          <Marker key={`dest-marker-${id}`} position={dest.pos} icon={destIcon}>
             <Popup>
               <div className="font-bold text-lg text-primary">{dest.name}</div>
               <div className="text-xs text-on-surface-variant font-medium">Terminal for Bus {id}</div>
             </Popup>
          </Marker>
        ))}

        {/* User Location Marker */}
        {userLocation && (
          <Marker position={userLocation} icon={userIcon}>
             <Popup><div className="font-bold">You (Customer)</div></Popup>
          </Marker>
        )}

        {/* Active Fleet & Color-Coded Routes */}
        {activeBuses.map(bus => {
           const config = BUS_DESTINATIONS[bus.bus_id] || DEFAULT_DEST;
           const routeColor = bus.bus_id === 'B124' ? '#218c74' : '#0056b3';
           
           return (
             <div key={bus.bus_id}>
               <BusMarker 
                 id={bus.bus_id} 
                 position={[bus.lat, bus.lon]} 
                 route={[]} 
                 icon={busIcon} 
                 color={routeColor} 
                 isOffline={isOffline} 
               />
               
               {/* Dynamic Color-Coded Route Line */}
               {!isOffline && (
                 <Polyline 
                   positions={[[bus.lat, bus.lon], config.pos]} 
                   pathOptions={{ 
                     color: routeColor, 
                     weight: 4, 
                     dashArray: '10, 10', 
                     opacity: 0.7,
                     lineJoin: 'round'
                   }} 
                 />
               )}
             </div>
           );
        })}
      </MapContainer>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-[1000] bg-white/90 backdrop-blur-md px-6 py-2.5 rounded-full shadow-[0_4px_16px_rgba(0,0,0,0.06)] border border-outline-variant/30 flex items-center gap-6">
        <div className="flex items-center gap-2.5">
          <div className="w-3.5 h-3.5 rounded-[4px] bg-[#2980b9] border border-white shadow-sm ring-2 ring-[#2980b9]/20"></div>
          <span className="text-xs font-bold text-on-surface uppercase tracking-wide">Bus</span>
        </div>
        <div className="w-px h-4 bg-outline-variant/40"></div>
        <div className="flex items-center gap-2.5">
          <div className="w-3.5 h-3.5 rounded-full bg-[#3498db] animate-pulse border border-white shadow-sm ring-2 ring-[#3498db]/20"></div>
          <span className="text-xs font-bold text-on-surface uppercase tracking-wide">You</span>
        </div>
        <div className="w-px h-4 bg-outline-variant/40"></div>
        <div className="flex items-center gap-2.5">
          <div className="w-3.5 h-3.5 rounded-md bg-[#e74c3c] border border-white shadow-sm ring-2 ring-[#e74c3c]/20"></div>
          <span className="text-xs font-bold text-on-surface uppercase tracking-wide">Destination</span>
        </div>
      </div>

      {/* Floating Info Cards Mapped dynamically from live hardware array */}
      <div className={`absolute top-8 left-8 z-[1000] flex flex-col gap-4 overflow-y-auto max-h-[85vh] transition-opacity duration-500 ${(connState === 'connecting') ? 'opacity-0' : 'opacity-100'}`}>
        {activeBuses.map((bus, i) => {
          const dest = BUS_DESTINATIONS[bus.bus_id] || DEFAULT_DEST;
          const info = getRouteInfo([bus.lat, bus.lon], dest.pos);
          const isAlt = i % 2 !== 0; 
          
          return (
            <div key={bus.bus_id} className="bg-white/80 backdrop-blur-3xl rounded-3xl p-5 shadow-[0_8px_32px_rgba(0,0,0,0.08)] border border-white/60 flex flex-col gap-4 w-72 transition-all">
              <div className="flex justify-between items-start">
                 <div className="flex items-center gap-3">
                    <div className={`p-2.5 rounded-xl border ${isOffline ? 'bg-gray-100 text-gray-500 border-gray-200' : isAlt ? 'bg-[#218c74]/10 text-[#218c74] border-[#218c74]/20' : 'bg-primary/10 text-primary border-primary/20'}`}>
                       <span className="material-symbols-outlined text-[20px]">directions_bus</span>
                    </div>
                    <div>
                       <p className="font-body text-[10px] uppercase tracking-widest text-on-surface-variant/80 font-bold">Bus ID</p>
                       <p className={`font-headline font-extrabold text-xl leading-none ${isOffline ? 'text-gray-500' : isAlt ? 'text-[#218c74]' : 'text-[#0056b3]'}`}>{bus.bus_id}</p>
                    </div>
                 </div>
                 <div className="text-right">
                   <div className="flex flex-col items-end">
                     <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider ${info.status === 'Arriving' ? 'bg-orange-100 text-orange-700' : isOffline ? 'bg-error/10 text-error' : info.status === 'Arrived' ? 'bg-gray-100 text-gray-500' : isAlt ? 'bg-[#e0f2ec] text-[#218c74]' : 'bg-green-100 text-green-700'}`}>
                       {info.status}
                     </span>
                     <p className="text-[9px] font-bold text-on-surface-variant/60 mt-1 uppercase tracking-tighter">To: {dest.name}</p>
                   </div>
                 </div>
              </div>
              <div className="grid grid-cols-2 gap-4 border-t border-outline-variant/30 pt-4">
                 <div>
                    <p className="font-body text-[10px] uppercase tracking-widest text-on-surface-variant/80 font-bold mb-1 flex items-center gap-1">
                       <span className="material-symbols-outlined text-[14px]">speed</span> Speed
                    </p>
                    <p className={`font-headline font-bold text-lg leading-none ${isOffline ? 'text-error text-sm mt-2' : 'text-on-surface'}`}>{info.speedKmh} {isOffline ? '' : <span className="text-xs font-medium text-gray-500">km/h</span>}</p>
                 </div>
                 <div>
                    <p className="font-body text-[10px] uppercase tracking-widest text-on-surface-variant/80 font-bold mb-1 flex items-center gap-1">
                       <span className="material-symbols-outlined text-[14px]">schedule</span> ETA
                    </p>
                    <p className={`font-headline font-bold text-lg leading-none ${isOffline ? 'text-error text-sm mt-2' : isAlt ? 'text-[#218c74]' : 'text-[#0056b3]'}`}>{info.etaStr}</p>
                 </div>
              </div>
            </div>
          );
        })}
      </div>


      <div className={`absolute bottom-6 left-8 z-[1000] transition-opacity duration-500 ${connState === 'connecting' ? 'opacity-0' : 'opacity-100'}`}>
        <div className="bg-white/90 backdrop-blur-3xl rounded-2xl p-4 shadow-lg border border-white/60 flex flex-col gap-2.5 w-72">
          <p className="font-body text-[10px] uppercase tracking-widest text-[#555f6b] font-bold mb-1 flex items-center gap-1 border-b border-outline-variant/30 pb-2">
            <span className="material-symbols-outlined text-[14px]">query_stats</span> Live Telemetry Settings
          </p>
          <div className="flex flex-col gap-0.5 mt-1.5">
            <span className="text-[10px] text-on-surface-variant/70 uppercase font-semibold">Fleet Status</span>
            <span className="text-xs font-bold text-on-surface flex items-center gap-1.5"><div className="w-1.5 h-1.5 bg-[#218c74] rounded-full"></div> Active Vehicles: {activeBuses.length}</span>
          </div>
          <div className="flex flex-col gap-0.5 mt-1.5">
            <span className="text-[10px] text-on-surface-variant/70 uppercase font-semibold">Polling Rate</span>
            <span className={`text-xs font-bold flex items-center gap-1.5 ${isOffline ? 'text-error' : 'text-on-surface'}`}><div className={`w-1.5 h-1.5 rounded-full ${isOffline ? 'bg-error animate-pulse' : 'bg-green-500'}`}></div> {isOffline ? 'Latency: Disconnected' : 'Latency: ~2.0 seconds'}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
