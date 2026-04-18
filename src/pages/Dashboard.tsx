import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Heatmap } from '../components/dashboard/Heatmap';
import { SmartFeed } from '../components/dashboard/SmartFeed';
import { ZoneCards } from '../components/dashboard/ZoneCards';

export function Dashboard() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate the main header
      gsap.from(".dash-header", {
        y: -30, opacity: 0, duration: 0.8, ease: "power3.out"
      });

      // Stagger the main panels (Heatmap, SmartFeed)
      gsap.from(".dash-panel", {
        y: 50, opacity: 0, duration: 0.8, stagger: 0.2, ease: "back.out(1.5)", delay: 0.2
      });

      // Animate the Zone Cards wrapper
      gsap.from(".zone-cards-wrapper", {
        y: 40, opacity: 0, duration: 0.8, ease: "power2.out", delay: 0.6
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="p-6 md:p-12 min-h-[calc(100vh-4rem)] bg-primary" ref={containerRef}>
      <div className="max-w-7xl mx-auto">
        <h1 className="dash-header text-3xl font-sans font-bold text-white mb-2 uppercase tracking-widest drop-shadow-[0_0_15px_rgba(0,212,255,0.3)]">Tactical View</h1>
        <p className="dash-header text-xs text-accent-1 font-body uppercase tracking-[0.2em] mb-10">Live Venue Interpolation</p>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Heatmap Area */}
          <div className="dash-panel lg:col-span-2 glass-panel p-6 h-[600px] flex items-center justify-center border-accent-2/20 relative shadow-2xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-accent-2/5 to-transparent pointer-events-none" />
            <Heatmap />
          </div>
          
          {/* Smart Feed Area */}
          <div className="dash-panel glass-panel p-6 h-[600px] flex flex-col items-center justify-start border border-accent-3/20 overflow-hidden relative shadow-2xl">
            <h2 className="text-xl font-sans uppercase font-bold w-full text-white mb-6 border-b border-white/10 pb-4 tracking-widest">Live Intel</h2>
            <SmartFeed />
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent-1 to-transparent opacity-50" />
            <div className="absolute bottom-0 left-0 w-full h-16 bg-gradient-to-t from-neutral to-transparent pointer-events-none" />
          </div>
        </div>
        
        {/* Animated Slide Cards Area */}
        <div className="mt-12 w-full zone-cards-wrapper">
            <ZoneCards />
        </div>
      </div>
    </div>
  );
}
