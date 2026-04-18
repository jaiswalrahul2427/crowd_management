import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, AlertTriangle, ArrowRightCircle } from 'lucide-react';
import { useData } from '../../contexts/DataContext';

export function SmartFeed() {
  const { zones, alerts, addAlert } = useData();

  // Simulated AI Logic analyzing zones
  useEffect(() => {
    let tick = 0;
    const aiInterval = setInterval(() => {
      // Find lowest wait time zone
      const optimalZone = [...zones].sort((a, b) => a.waitMinutes - b.waitMinutes)[0];

      if (optimalZone) {
        if (tick % 2 === 0 && optimalZone.waitMinutes < 10) {
          addAlert({
            type: 'info',
            message: `Go to ${optimalZone.name} now \u2014 only ${optimalZone.waitMinutes} min wait!`,
            targetZoneId: optimalZone.id
          });
        } else {
          // Surge alert randomly
          addAlert({
            type: 'surge',
            message: `Density surge detected near Sector ${Math.floor(Math.random() * 9) + 1} restrooms.`,
          });
        }
      }
      tick++;
    }, 4500); // AI tip every 4.5s

    return () => clearInterval(aiInterval);
  }, [zones, addAlert]);

  return (
    <div className="w-full h-full flex flex-col space-y-4 overflow-y-auto pr-2 custom-scrollbar">
      <AnimatePresence>
        {alerts.slice().reverse().map(alert => (
          <motion.div
            key={alert.id}
            initial={{ opacity: 0, x: 50, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
            className={`w-full p-4 rounded-xl border relative overflow-hidden backdrop-blur-md group
              ${alert.type === 'info' ? 'bg-accent-3/10 border-accent-3/30' : ''}
              ${alert.type === 'surge' ? 'bg-accent-1/10 border-accent-1/50' : ''}
              ${alert.type === 'clear' ? 'bg-accent-2/10 border-accent-2/30' : ''}
            `}
          >
            <div className="flex items-start">
              {alert.type === 'info' && <Sparkles className="w-5 h-5 text-accent-3 mt-0.5 mr-3 flex-shrink-0" />}
              {alert.type === 'surge' && <AlertTriangle className="w-5 h-5 text-accent-1 mt-0.5 mr-3 flex-shrink-0 animate-pulse" />}
              {alert.type === 'clear' && <ArrowRightCircle className="w-5 h-5 text-accent-2 mt-0.5 mr-3 flex-shrink-0" />}

              <div className="flex-1">
                <p className={`text-sm font-medium ${alert.type === 'info' ? 'text-accent-3' : 'text-white'}`}>
                  {alert.message}
                </p>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-xs text-text-muted">{alert.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  {alert.targetZoneId && (
                    <button className="text-xs font-bold text-white hover:text-accent-1 transition-colors cursor-pointer">
                      Navigate &rarr;
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Animated background gradient */}
            <div className={`absolute top-0 right-0 w-32 h-32 -mr-16 -mt-16 rounded-full blur-3xl opacity-20 transition-opacity group-hover:opacity-40
              ${alert.type === 'info' ? 'bg-accent-3' : ''}
              ${alert.type === 'surge' ? 'bg-accent-1' : ''}
              ${alert.type === 'clear' ? 'bg-accent-2' : ''}
            `} />
          </motion.div>
        ))}
      </AnimatePresence>

      {alerts.length === 0 && (
        <div className="flex flex-col items-center justify-center h-full text-text-muted opacity-50">
          <Sparkles className="w-8 h-8 mb-4" />
          <p>Analyzing venue traffic...</p>
        </div>
      )}
    </div>
  );
}
