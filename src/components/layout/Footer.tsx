import { ShieldAlert, MessageCircle, Globe, Link as LinkIcon } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="w-full bg-primary border-t border-white/5 pt-16 pb-8 relative z-20">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        <div className="col-span-1 md:col-span-2">
          <Link to="/" className="flex items-center space-x-2 group mb-4">
            <div className="w-8 h-8 rounded-lg bg-accent-1 flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300">
              <ShieldAlert className="w-5 h-5 text-primary" />
            </div>
            <span className="font-sans font-bold text-xl tracking-tight text-white">Venue<span className="text-accent-1">Flow</span></span>
          </Link>
          <p className="text-text-muted text-sm max-w-sm">
            The next-generation smart event experience platform focusing on ending wait times and improving crowd dynamics worldwide.
          </p>
        </div>
        
        <div>
          <h4 className="text-white font-bold mb-4">Platform</h4>
          <ul className="space-y-2 text-sm text-text-muted">
            <li><Link to="/dashboard" className="hover:text-accent-1 transition-colors">Live Dashboard</Link></li>
            <li><Link to="/profile" className="hover:text-accent-1 transition-colors">Tickets & Profile</Link></li>
            <li><Link to="/auth" className="hover:text-accent-1 transition-colors">Sign In</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-4">Connect</h4>
          <div className="flex space-x-4">
            <a href="#" className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-text-muted hover:text-white hover:bg-white/10 transition-colors">
              <MessageCircle className="w-4 h-4" />
            </a>
            <a href="#" className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-text-muted hover:text-white hover:bg-white/10 transition-colors">
              <Globe className="w-4 h-4" />
            </a>
            <a href="#" className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-text-muted hover:text-white hover:bg-white/10 transition-colors">
              <LinkIcon className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between">
        <p className="text-xs text-text-muted">© {new Date().getFullYear()} VenueFlow. All rights reserved.</p>
        <div className="flex space-x-4 mt-4 md:mt-0 text-xs text-text-muted">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
