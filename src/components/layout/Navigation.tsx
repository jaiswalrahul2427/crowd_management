import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldAlert, LayoutDashboard, User } from 'lucide-react';
import { twMerge } from 'tailwind-merge';

export function Navigation() {
  const location = useLocation();

  const links = [
    { name: 'Home', path: '/', icon: <ShieldAlert className="w-4 h-4" /> },
    { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
    { name: 'Profile', path: '/profile', icon: <User className="w-4 h-4" /> },
  ];

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between glass-panel px-6 py-3">

        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2 group cursor-pointer transition-opacity hover:opacity-80">
          <div className="w-8 h-8 rounded-lg bg-accent-1 flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300">
            <ShieldAlert className="w-5 h-5 text-primary" />
          </div>
          <span className="font-sans font-bold text-xl tracking-tight">Venue<span className="text-accent-1">Flow</span></span>
        </Link>

        {/* Links */}
        <div className="hidden md:flex items-center space-x-1 glass-card p-1">
          {links.map((link) => {
            const isActive = location.pathname === link.path;

            return (
              <Link
                key={link.name}
                to={link.path}
                className={twMerge(
                  "relative px-4 py-2 text-sm font-medium transition-colors duration-300 hover:text-white z-10 flex items-center space-x-2",
                  isActive ? "text-white" : "text-text-muted"
                )}
              >
                {link.icon}
                <span>{link.name}</span>
                {isActive && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute inset-0 bg-white/10 rounded-lg -z-10"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </div>

        {/* Auth CTA */}
        <div className="flex items-center space-x-4">
          <Link to="/auth" className="text-sm font-medium text-text-muted hover:text-white transition-colors duration-300">
            Sign In
          </Link>
          <Link to="/auth" className="text-sm font-medium bg-accent-1 text-primary px-5 py-2 rounded-lg hover:bg-white transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,77,0,0.4)]">
            Join Event
          </Link>
        </div>
      </div>
    </motion.nav>
  );
}
