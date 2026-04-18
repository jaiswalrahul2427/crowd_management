import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ShieldAlert, Mail, Lock, User, Globe } from 'lucide-react';

export function Auth() {
  const [isLogin, setIsLogin] = useState(true);

  const toggleAuthMode = () => setIsLogin(!isLogin);

  return (
    <div className="min-h-[calc(100vh-6rem)] flex items-center justify-center px-4 py-12 relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-1/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-3/20 rounded-full blur-[100px] pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="glass-panel p-8 sm:p-10 border border-white/10 shadow-2xl relative overflow-hidden bg-neutral/80">
          
          <div className="flex flex-col items-center mb-8">
            <div className="w-12 h-12 bg-accent-1 rounded-xl flex items-center justify-center mb-4">
              <ShieldAlert className="w-6 h-6 text-primary" />
            </div>
            <h2 className="text-2xl font-bold text-white text-center">
              {isLogin ? 'Welcome Back' : 'Create an Account'}
            </h2>
            <p className="text-text-muted text-sm mt-2 text-center">
              {isLogin ? 'Enter your details to access the dashboard' : 'Join VenueFlow to skip the lines forever'}
            </p>
          </div>

          <AnimatePresence mode="wait">
            <motion.form 
              key={isLogin ? 'login' : 'signup'}
              initial={{ opacity: 0, x: isLogin ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: isLogin ? 20 : -20 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
              onSubmit={(e) => { e.preventDefault(); /* mock submission */ }}
            >
              {!isLogin && (
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-text-muted" />
                  </div>
                  <input 
                    type="text" 
                    placeholder="Full Name" 
                    className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-accent-1/50 transition-all"
                    required
                  />
                </div>
              )}
              
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-text-muted" />
                </div>
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-accent-1/50 transition-all"
                  required
                />
              </div>

              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-text-muted" />
                </div>
                <input 
                  type="password" 
                  placeholder="Password" 
                  className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-accent-1/50 transition-all"
                  required
                />
              </div>

              {isLogin && (
                <div className="flex justify-end">
                  <a href="#" className="text-xs text-accent-1 hover:text-white transition-colors">Forgot password?</a>
                </div>
              )}

              <button 
                type="submit" 
                className="w-full py-3.5 bg-accent-1 text-primary font-bold text-lg rounded-xl overflow-hidden transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,77,0,0.4)] mt-6 flex items-center justify-center hover:scale-[1.02]"
              >
                {isLogin ? 'Sign In' : 'Create Account'}
                <ArrowRight className="w-5 h-5 ml-2" />
              </button>
            </motion.form>
          </AnimatePresence>

          <div className="mt-6 flex items-center justify-center text-sm text-text-muted">
            <span className="w-full border-t border-white/10" />
            <span className="px-4">or</span>
            <span className="w-full border-t border-white/10" />
          </div>

          <button className="w-full mt-6 py-3 bg-white/5 border border-white/10 text-white font-medium rounded-xl hover:bg-white/10 transition-colors flex items-center justify-center">
            <Globe className="w-5 h-5 mr-3" />
            Continue with Google
          </button>

          <p className="mt-8 text-center text-sm text-text-muted">
            {isLogin ? "Don't have an account?" : "Already have an account?"}{' '}
            <button onClick={toggleAuthMode} className="text-white hover:text-accent-1 font-semibold transition-colors underline decoration-white/30 underline-offset-4">
              {isLogin ? 'Sign up here' : 'Sign in here'}
            </button>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
