import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useData } from '../../contexts/DataContext';
import { X, Clock, Users, Navigation } from 'lucide-react';
import confetti from 'canvas-confetti';

export function ZoneCards() {
  const { zones } = useData();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);

  const handleConfetti = (wait: number, e: React.MouseEvent) => {
    if (wait < 10) {
      const rect = (e.target as HTMLElement).getBoundingClientRect();
      const x = (rect.left + rect.width / 2) / window.innerWidth;
      const y = (rect.top + rect.height / 2) / window.innerHeight;

      confetti({
        particleCount: 50,
        spread: 60,
        origin: { x, y },
        colors: ['#00E5A0', '#FFD700', '#ffffff']
      });
    }
  };

  return (
    <div className="relative w-full overflow-visible">
      {/* Scrollable Container */}
      <div
        ref={containerRef}
        className="flex space-x-6 overflow-x-auto pb-8 pt-4 px-2 snap-x snap-mandatory custom-scrollbar"
        style={{ scrollBehavior: 'smooth' }}
      >
        {zones.map((zone) => {
          const isCongested = zone.status === 'congested';
          const statusColor = isCongested ? 'text-accent-1' : 'text-accent-2';
          const bgColor = isCongested ? 'bg-accent-1' : 'bg-accent-2';

          return (
            <motion.div
              key={zone.id}
              layoutId={`card-${zone.id}`}
              onClick={(e) => {
                setExpandedId(zone.id);
                handleConfetti(zone.waitMinutes, e);
              }}
              className="flex-shrink-0 snap-center w-72 glass-card p-5 cursor-pointer relative overflow-hidden group border border-white/10 hover:border-white/30"
              whileHover={{ scale: 1.04, y: -5 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            >
              {/* Background pulse for congested */}
              {isCongested && (
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-accent-1/20 rounded-full blur-2xl animate-pulse" />
              )}

              <h3 className="text-xl font-bold text-white mb-1 relative z-10">{zone.name}</h3>
              <p className="text-xs text-text-muted mb-4 relative z-10 capitalize">{zone.category}</p>

              <div className="space-y-4 relative z-10">
                {/* Density Bar */}
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-text-muted"><Users className="w-3 h-3 inline mr-1" /> Crowd</span>
                    <span className="font-mono">{zone.crowdDensity}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      className={`h-full ${bgColor} rounded-full`}
                      initial={{ width: 0 }}
                      animate={{ width: `${zone.crowdDensity}%` }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                    />
                  </div>
                </div>

                {/* Wait Time */}
                <div className="flex items-end justify-between border-t border-white/5 pt-3">
                  <span className="text-xs text-text-muted flex items-center">
                    <Clock className={`w-3 h-3 mr-1 ${statusColor}`} /> Wait Time
                  </span>
                  <span className="font-mono text-lg font-bold">
                    {zone.waitMinutes} <span className="text-xs text-text-muted font-sans font-normal">m</span>
                  </span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Expanded Shared Layout Modal */}
      <AnimatePresence>
        {expandedId && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center pointer-events-none">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-primary/80 backdrop-blur-sm pointer-events-auto"
              onClick={() => setExpandedId(null)}
            />

            {zones.filter(z => z.id === expandedId).map(zone => {
              const isCongested = zone.status === 'congested';

              return (
                <motion.div
                  key="expanded"
                  layoutId={`card-${zone.id}`}
                  className="relative pointer-events-auto bg-neutral border border-white/10 rounded-2xl w-full max-w-2xl p-8 shadow-2xl z-10 overflow-hidden"
                >
                  <button
                    onClick={() => setExpandedId(null)}
                    className="absolute top-6 right-6 text-text-muted hover:text-white transition-colors cursor-pointer"
                  >
                    <X className="w-6 h-6" />
                  </button>

                  <div className="flex items-center space-x-4 mb-8">
                    <div className={`p-4 rounded-xl ${isCongested ? 'bg-accent-1/20 text-accent-1' : 'bg-accent-2/20 text-accent-2'}`}>
                      <Navigation className="w-8 h-8" />
                    </div>
                    <div>
                      <h2 className="text-3xl font-bold text-white mb-1">{zone.name}</h2>
                      <p className="text-text-muted capitalize">{zone.status} • {zone.category}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6 mb-8">
                    <div className="glass-card p-4">
                      <p className="text-sm text-text-muted mb-2">Live Capacity</p>
                      <p className="text-2xl font-mono text-white">{zone.currentCrowd} <span className="text-sm text-text-muted">/ {zone.capacity}</span></p>
                    </div>
                    <div className="glass-card p-4">
                      <p className="text-sm text-text-muted mb-2">Wait Time Trend</p>
                      <p className="text-2xl font-mono text-white flex items-baseline">
                        {zone.waitMinutes} <span className="text-sm text-text-muted ml-1 font-sans font-medium">mins</span>
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-black/40 p-6">
                    <h4 className="font-semibold text-white mb-2 flex items-center">
                      <Clock className="w-4 h-4 mr-2" /> Live Analytics
                    </h4>
                    <p className="text-sm text-text-muted leading-relaxed">
                      Recharts wait-time trend graph would render here showing historical data for the last 2 hours.
                    </p>
                  </div>

                  <button className="w-full mt-6 py-4 rounded-xl text-primary font-bold transition-all hover:scale-[1.02] cursor-pointer" style={{ backgroundColor: isCongested ? '#FF4D00' : '#00E5A0' }}>
                    Notify me when wait time drops
                  </button>
                </motion.div>
              )
            })}
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
