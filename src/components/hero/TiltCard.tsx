import { useEffect, useRef } from 'react';
import VanillaTilt from 'vanilla-tilt';
import { Activity, Users, Clock } from 'lucide-react';

export function TiltCard() {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (cardRef.current) {
      VanillaTilt.init(cardRef.current, {
        max: 15,
        speed: 400,
        glare: true,
        "max-glare": 0.2,
        scale: 1.02,
      });
    }
  }, []);

  return (
    <div 
      ref={cardRef} 
      className="glass-card relative overflow-hidden group p-6 w-full max-w-sm mx-auto shadow-xl border-border-default border"
      style={{
        transformStyle: 'preserve-3d',
      }}
    >
      <div 
        className="absolute inset-0 bg-gradient-to-br from-accent-1/10 via-transparent to-accent-2/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
      />
      
      <div className="flex items-center justify-between mb-6" style={{ transform: 'translateZ(30px)' }}>
        <h3 className="text-text-main font-bold text-lg flex items-center">
          <Activity className="w-5 h-5 text-accent-1 mr-2" />
          Live Venue Stats
        </h3>
        <span className="flex h-3 w-3 relative">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-1 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-accent-1"></span>
        </span>
      </div>

      <div className="space-y-4" style={{ transform: 'translateZ(40px)' }}>
        {/* Stat Item */}
        <div className="flex items-center justify-between p-3 rounded-lg bg-warm-sand/40 border border-border-default/20">
          <div className="flex items-center text-text-muted">
            <Users className="w-4 h-4 mr-2" />
            <span>Total Crowd</span>
          </div>
          <div className="text-text-main font-mono font-bold">84% Capacity</div>
        </div>

        {/* Stat Item */}
        <div className="flex items-center justify-between p-3 rounded-lg bg-warm-sand/40 border border-border-default/20">
          <div className="flex items-center text-text-muted">
            <Clock className="w-4 h-4 mr-2 text-accent-2" />
            <span>Avg Wait Time</span>
          </div>
          <div className="text-accent-2 font-mono font-bold leading-none flex items-baseline">
            12 <span className="text-xs ml-1 font-sans">mins</span>
          </div>
        </div>

        {/* Dynamic Zone alert */}
        <div className="mt-4 p-3 rounded-lg bg-accent-3/10 border border-accent-3/20">
          <p className="text-xs text-accent-3 font-medium">
            ✨ AI Tip: Food Court Zone D has the lowest line right now.
          </p>
        </div>
      </div>
    </div>
  );
}
