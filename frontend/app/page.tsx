import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Link from "next/link";
import LiveNetworkStatus from "./components/LiveNetworkStatus";
import HeroLiveCard from "./components/HeroLiveCard";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative w-full min-h-[819px] flex flex-col lg:flex-row items-center px-8 lg:px-24 py-16 gap-12 overflow-hidden bg-surface-container-low">
          <div className="lg:w-1/2 flex flex-col gap-8 z-10">
            <div className="flex flex-col gap-4">
              <span className="text-primary font-body font-medium tracking-wide uppercase text-sm">Welcome to UrbanFlow</span>
              <h1 className="font-headline font-extrabold text-5xl lg:text-7xl leading-tight tracking-tight text-on-surface">
                Real-Time Bus Tracking System
              </h1>

              {/* Feature Badges */}
              <div className="flex flex-wrap gap-3 mt-1 mb-2">
                <span className="bg-surface-container text-on-surface-variant text-xs md:text-sm font-bold px-4 py-2.5 rounded-full border border-outline-variant/40 shadow-sm flex items-center gap-1.5 tracking-wide"><span className="text-lg">🚍</span> Real-Time Tracking</span>
                <span className="bg-surface-container text-on-surface-variant text-xs md:text-sm font-bold px-4 py-2.5 rounded-full border border-outline-variant/40 shadow-sm flex items-center gap-1.5 tracking-wide"><span className="text-lg">📍</span> GPS Enabled</span>
                <span className="bg-surface-container text-on-surface-variant text-xs md:text-sm font-bold px-4 py-2.5 rounded-full border border-outline-variant/40 shadow-sm flex items-center gap-1.5 tracking-wide"><span className="text-lg">⏱️</span> Live ETA</span>
              </div>

              <p className="font-body text-on-surface-variant text-lg lg:text-xl leading-relaxed max-w-xl">
                Live tracking and ETA prediction using real-time GPS and simulation.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Link href="/tracking" className="bg-gradient-primary text-on-primary px-8 py-4 rounded-full font-headline font-semibold shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 active:scale-95 text-lg flex items-center gap-2">
                <span>Track Bus</span>
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>arrow_forward</span>
              </Link>
              <Link href="/driver" className="bg-surface-container-highest text-on-surface px-8 py-4 rounded-full font-headline font-semibold shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300 active:scale-95 text-lg flex items-center gap-2 border border-outline-variant/30">
                <span className="material-symbols-outlined">cell_tower</span>
                <span>Driver Portal</span>
              </Link>
            </div>
          </div>
          <div className="lg:w-1/2 w-full h-[400px] lg:h-[600px] relative rounded-[2rem] overflow-hidden shadow-2xl border border-surface-variant/20">
            <img alt="Modern city bus on a clean street" className="w-full h-full object-cover rounded-[2rem]" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA9Z-rbwdtHNNcyX1CL1XjF5bu6mi-WIUUZZ_aSItETYdocBYV7AH8x6xjkRV9tn5NHcWpnFEDFlgjs3-pLPnHFfplkDQL1EWua6KvTf9RN74HLpWhocek2QuShf3YHg2aZ0DWSu-xm0WTHMZt0CtbaY_52sMvfBhySQA52RPIt-zlX3gVLJ_DCxwk6cIYJgzjl2C5w4dhGJB3pPuUnn8HkMGIfMJttCs8XPaXOmjb7Oa-GnKMmwMwRjxakwvy09PmE7-Ff0vTy7_ok"/>
            {/* Dynamic Info Card overlaying the image */}
            <HeroLiveCard />
          </div>
        </section>

        {/* Features Section */}
        <section className="w-full px-8 lg:px-24 py-24 bg-surface" id="features">
          <div className="flex flex-col items-center mb-16 text-center max-w-2xl mx-auto gap-4">
            <h2 className="font-headline font-extrabold text-4xl text-on-surface">Designed for the Modern Commuter</h2>
            <p className="font-body text-on-surface-variant text-lg">Experience a fluid journey with tools built to eliminate transit uncertainty.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="bg-surface-container-lowest rounded-[1.5rem] p-10 flex flex-col gap-6 shadow-sm hover:shadow-xl border border-outline-variant/30 hover:-translate-y-2 transition-all duration-300">
              <div className="w-14 h-14 rounded-full bg-secondary-container flex items-center justify-center text-primary shadow-sm">
                <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>satellite_alt</span>
              </div>
              <div>
                <h3 className="font-headline font-bold text-2xl text-on-surface mb-3">Live GPS & simulation tracking</h3>
                <p className="font-body text-on-surface-variant leading-relaxed">Watch the system simulate live vehicle paths traversing Guntur city coordinates with dedicated GPS telemetry overlays.</p>
              </div>
            </div>
            <div className="bg-surface-container-lowest rounded-[1.5rem] p-10 flex flex-col gap-6 shadow-sm hover:shadow-xl border border-outline-variant/30 hover:-translate-y-2 transition-all duration-300">
              <div className="w-14 h-14 rounded-full bg-secondary-container flex items-center justify-center text-primary shadow-sm">
                <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>schedule</span>
              </div>
              <div>
                <h3 className="font-headline font-bold text-2xl text-on-surface mb-3">Distance-based ETA calculation</h3>
                <p className="font-body text-on-surface-variant leading-relaxed">Computed arrival predictions based on direct geospatial distance measurements and realistic urban speed metrics.</p>
              </div>
            </div>
            <div className="bg-surface-container-lowest rounded-[1.5rem] p-10 flex flex-col gap-6 shadow-sm hover:shadow-xl border border-outline-variant/30 hover:-translate-y-2 transition-all duration-300">
              <div className="w-14 h-14 rounded-full bg-secondary-container flex items-center justify-center text-primary shadow-sm">
                <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>touch_app</span>
              </div>
              <div>
                <h3 className="font-headline font-bold text-2xl text-on-surface mb-3">Easy to Use</h3>
                <p className="font-body text-on-surface-variant leading-relaxed">A minimalist, uncluttered interface that gives you exactly what you need with a single glance.</p>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section className="w-full px-8 lg:px-24 py-24 bg-surface-container-low" id="about">
          <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 flex flex-col gap-6">
              <h2 className="font-headline font-extrabold text-4xl text-on-surface">The end of transit anxiety.</h2>
              <p className="font-body text-on-surface-variant text-lg leading-relaxed">
                Public transit has historically been plagued by uncertainty. Waiting at a stop without knowing when, or if, your ride will arrive creates unnecessary stress in our daily lives.
              </p>
              <p className="font-body text-on-surface-variant text-lg leading-relaxed">
                UrbanFlow provides absolute visibility. By turning complex transit data into a simple, elegant visual experience, we put the control back in your hands. Plan your departure to the minute.
              </p>
            </div>
            <div className="lg:w-1/2 w-full relative">
              <LiveNetworkStatus />
              <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-secondary-container rounded-full blur-3xl opacity-50 z-0"></div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
