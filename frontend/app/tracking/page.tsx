"use client";

import dynamic from "next/dynamic";
import Navbar from "../components/Navbar";

const MapComponent = dynamic(() => import("../components/MapComponent"), {
  ssr: false,
});

export default function Tracking() {
  return (
    <>
      <Navbar />
      {/* Main Content Area: Map & Overlay */}
      <main className="flex-grow relative bg-surface-dim overflow-hidden">
        {/* Interactive Map Placeholder */}
        <div className="absolute inset-0 z-0">
          <MapComponent />
          {/* Map Overlay Gradient (to ensure readability of floating elements) */}
          <div className="absolute inset-0 bg-gradient-to-t from-surface/40 to-transparent pointer-events-none"></div>
        </div>

      </main>
    </>
  );
}
