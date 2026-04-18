import {  AnimatePresence, motion } from 'framer-motion';
import { useData } from '../../contexts/DataContext';
import { AlertTriangle, Sparkles, ArrowRightCircle, X } from 'lucide-react';
import { useEffect } from 'react';

export function NotificationToasts() {
  const { alerts, removeAlert } = useData();

  // Auto-dismiss alerts after 8 seconds
  useEffect(() => {
    const timeouts = alerts.map(alert => {
      return setTimeout(() => {
        removeAlert(alert.id);
      }, 8000);
    });

    return () => timeouts.forEach(clearTimeout);
  }, [alerts, removeAlert]);

  return (
    <div className="fixed bottom-6 right-6 z-[1000] flex flex-col items-end space-y-3 max-w-sm w-full pointer-events-none">
      <AnimatePresence>
        {alerts.slice(-4).map((alert) => (
          <motion.div
            key={alert.id}
            initial={{ opacity: 0, x: 100, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.2 } }}
            className={`pointer-events-auto relative w-full p-4 rounded-xl border shadow-xl overflow-hidden backdrop-blur-md group
              ${alert.type === 'info' ? 'bg-neutral/90 border-accent-3/50' : ''}
              ${alert.type === 'surge' ? 'bg-neutral/90 border-accent-1/50' : ''}
              ${alert.type === 'clear' ? 'bg-neutral/90 border-accent-2/50' : ''}
            `}
          >
            <div className="flex items-start">
              <div className={`p-2 rounded-lg mr-3
                ${alert.type === 'info' ? 'bg-accent-3/20 text-accent-3' : ''}
                ${alert.type === 'surge' ? 'bg-accent-1/20 text-accent-1' : ''}
                ${alert.type === 'clear' ? 'bg-accent-2/20 text-accent-2' : ''}
              `}>
                {alert.type === 'info' && <Sparkles className="w-5 h-5" />}
                {alert.type === 'surge' && <AlertTriangle className="w-5 h-5" />}
                {alert.type === 'clear' && <ArrowRightCircle className="w-5 h-5" />}
              </div>
              
              <div className="flex-1 pr-4">
                 <h4 className={`text-sm font-bold mb-1
                  ${alert.type === 'info' ? 'text-accent-3' : ''}
                  ${alert.type === 'surge' ? 'text-accent-1' : ''}
                  ${alert.type === 'clear' ? 'text-accent-2' : ''}
                 `}>
                  {alert.type === 'surge' && 'Crowd Surge'}
                  {alert.type === 'info' && 'Smart Suggestion'}
                  {alert.type === 'clear' && 'Queue Cleared'}
                 </h4>
                <p className="text-sm text-text-main">
                  {alert.message}
                </p>
              </div>

              <button 
                onClick={() => removeAlert(alert.id)}
                className="text-text-muted hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Progress bar for auto-dismiss timer */}
            <motion.div 
              className={`absolute bottom-0 left-0 h-1 
                ${alert.type === 'info' ? 'bg-accent-3' : ''}
                ${alert.type === 'surge' ? 'bg-accent-1' : ''}
                ${alert.type === 'clear' ? 'bg-accent-2' : ''}
              `}
              initial={{ width: '100%' }}
              animate={{ width: 0 }}
              transition={{ duration: 8, ease: "linear" }}
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
