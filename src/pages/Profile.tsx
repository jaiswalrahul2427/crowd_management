import { motion } from 'framer-motion';
import { ShieldAlert, Bell, Star, Ticket, Clock, CheckCircle } from 'lucide-react';

export function Profile() {
  return (
    <div className="p-6 md:p-12 min-h-[calc(100vh-6rem)] bg-primary">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-5xl mx-auto"
      >
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-12 border-b border-white/5 pb-8">
          <div className="flex items-center space-x-6">
            <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-accent-1/40 to-accent-3/20 border border-white/10 flex items-center justify-center text-3xl">
              🦸
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">Alex Johnson</h1>
              <div className="flex items-center space-x-3 text-sm">
                <span className="bg-gold/20 text-gold px-3 py-1 rounded-full font-semibold flex items-center border border-gold/30">
                  <Star className="w-3 h-3 mr-1 fill-gold" />
                  VIP Tier
                </span>
                <span className="text-text-muted flex items-center">
                  <ShieldAlert className="w-4 h-4 mr-1 opacity-50" />
                  Member since 2024
                </span>
              </div>
            </div>
          </div>

          <button className="hidden md:flex mt-4 md:mt-0 px-6 py-2 border border-white/10 rounded-lg text-sm hover:bg-white/5 transition-colors text-white">
            Edit Profile
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Active Tickets */}
          <div className="md:col-span-2 space-y-6">
            <h2 className="text-xl font-bold text-white mb-4 flex items-center">
              <Ticket className="w-5 h-5 mr-2 text-accent-1" />
              Active Event Passes
            </h2>

            <div className="glass-card p-0 overflow-hidden border border-white/10">
              <div className="bg-accent-1 h-2 w-full" />
              <div className="p-6 flex flex-col sm:flex-row items-center justify-between gap-6">
                <div className="flex-1">
                  <div className="text-xs text-text-muted mb-1 font-bold tracking-wider uppercase">Today</div>
                  <h3 className="text-xl font-bold text-white mb-2">World Championship Finals</h3>
                  <p className="text-accent-2 font-mono text-sm bg-accent-2/10 inline-block px-2 py-1 rounded">Section 104 • Row A • Seat 12</p>
                </div>

                <div className="flex flex-col items-center justify-center p-4 border border-white/5 bg-black/30 rounded-xl min-w-[120px]">
                  <CheckCircle className="w-8 h-8 text-accent-2 mb-2" />
                  <span className="text-xs text-text-muted">Checked In</span>
                </div>
              </div>
            </div>

            {/* Past Events */}
            <h2 className="text-xl font-bold text-white mb-4 mt-12 flex items-center">
              <Clock className="w-5 h-5 mr-2 text-text-muted" />
              Past Events
            </h2>
            <div className="glass-panel p-6 border border-white/5 opacity-70">
              <div className="flex justify-between items-center py-3 border-b border-white/5">
                <div>
                  <h4 className="text-white font-medium">Summer Music Festival</h4>
                  <p className="text-xs text-text-muted">August 12, 2025</p>
                </div>
                <span className="text-xs text-text-muted bg-white/5 px-2 py-1 rounded">General</span>
              </div>
              <div className="flex justify-between items-center py-3">
                <div>
                  <h4 className="text-white font-medium">Regional Qualifiers</h4>
                  <p className="text-xs text-text-muted">May 4, 2025</p>
                </div>
                <span className="text-xs text-text-muted bg-white/5 px-2 py-1 rounded">VIP</span>
              </div>
            </div>
          </div>

          {/* Preferences Sidebar */}
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-white mb-4 flex items-center">
              <Bell className="w-5 h-5 mr-2 text-accent-3" />
              Preferences
            </h2>

            <div className="glass-panel p-6 border border-white/10 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-white">Smart Push Alerts</h4>
                  <p className="text-xs text-text-muted">Receive AI routing tips</p>
                </div>
                <div className="w-10 h-6 bg-accent-3 rounded-full relative cursor-pointer">
                  <div className="w-4 h-4 bg-white rounded-full absolute right-1 top-1 shadow-sm" />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-white">Crowd Surge Warnings</h4>
                  <p className="text-xs text-text-muted">Critical congestion alerts</p>
                </div>
                <div className="w-10 h-6 bg-accent-1 rounded-full relative cursor-pointer">
                  <div className="w-4 h-4 bg-white rounded-full absolute right-1 top-1 shadow-sm" />
                </div>
              </div>

              <div className="flex items-center justify-between opacity-50">
                <div>
                  <h4 className="text-sm font-bold text-white">Email Promotions</h4>
                  <p className="text-xs text-text-muted">Marketing and offers</p>
                </div>
                <div className="w-10 h-6 bg-white/10 rounded-full relative cursor-pointer">
                  <div className="w-4 h-4 bg-text-muted rounded-full absolute left-1 top-1 shadow-sm" />
                </div>
              </div>
            </div>

            <button className="w-full py-3 border border-red-500/30 text-red-400 rounded-xl hover:bg-red-500/10 transition-colors text-sm font-medium mt-12">
              Sign Out
            </button>
          </div>

        </div>
      </motion.div>
    </div>
  );
}
