import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { TextPlugin } from 'gsap/TextPlugin';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ParticlesBackground } from '../components/hero/ParticlesBackground';
import { TiltCard } from '../components/hero/TiltCard';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown, Activity, Map, Zap, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

gsap.registerPlugin(TextPlugin, ScrollTrigger);

export function Home() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const techGridRef = useRef<HTMLElement>(null);
  const impactRef = useRef<HTMLElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero Typwriter Animation
      if (titleRef.current) {
        gsap.to(titleRef.current, {
          duration: 3,
          text: "Your stadium. Zero queues. Total control.",
          ease: "none",
          delay: 0.5
        });
      }

      // Tech Grid Scroll Animation
      if (techGridRef.current) {
        gsap.from(".tech-card", {
          scrollTrigger: {
            trigger: techGridRef.current,
            start: "top 80%",
          },
          y: 60,
          opacity: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: "power3.out"
        });
      }

      // Impact Stats Scroll Animation
      if (impactRef.current) {
        gsap.from(".impact-text", {
          scrollTrigger: { trigger: impactRef.current, start: "top 75%" },
          y: 30, opacity: 0, duration: 0.7, ease: "power2.out"
        });

        gsap.from(".impact-stat", {
          scrollTrigger: { trigger: impactRef.current, start: "top 65%" },
          scale: 0.5, opacity: 0, duration: 0.6, stagger: 0.2, ease: "back.out(2)"
        });

        gsap.from(".impact-testimonial", {
          scrollTrigger: { trigger: impactRef.current, start: "top 70%" },
          x: 50, opacity: 0, duration: 0.8, stagger: 0.3, ease: "power3.out"
        });
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="relative min-h-screen">
      <ParticlesBackground />

      {/* Hero Section */}
      <section className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-6rem)] px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="max-w-4xl mx-auto flex flex-col items-center pt-12 md:pt-0 w-full"
        >
          <div className="inline-flex items-center space-x-2 bg-neutral border border-border-default rounded-full px-4 py-1.5 mb-8">
            <span className="w-2 h-2 rounded-full bg-accent-1 animate-pulse" />
            <span className="text-sm font-medium text-text-muted">VenueFlow is live in Demo Mode</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight mb-6 h-[160px] sm:h-[140px] md:h-[150px] flex items-center justify-center bg-clip-text text-transparent bg-gradient-to-r from-text-main via-text-main/80 to-text-main/60">
            <span ref={titleRef}></span>
            <span className="animate-blink ml-1 border-r-4 border-accent-1 inline-block h-[1em]" />
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-text-muted mb-12 max-w-2xl mx-auto leading-relaxed px-4">
            The next-generation smart event experience platform. We solve crowd congestion, eliminate wait times, and bring intelligence to large-scale sporting venues.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 w-full mb-16 px-4">
            <button
              onClick={() => navigate('/dashboard')}
              className="w-full sm:w-auto group relative px-8 py-4 bg-accent-1 text-pure-white font-bold text-lg rounded-xl overflow-hidden transition-all duration-300 hover:shadow-[0_0_40px_rgba(255,87,34,0.3)] transform hover:scale-105"
            >
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out" />
              <span className="relative flex items-center justify-center sm:justify-start">
                Enter Dashboard
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>

            <button className="w-full sm:w-auto px-8 py-4 bg-neutral text-text-main font-bold text-lg rounded-xl border border-border-default hover:bg-warm-sand transition-colors duration-300">
              View Features
            </button>
          </div>

          {/* 3D Tilt Card Section */}
          <div className="w-full relative z-20 px-4">
            <TiltCard />
          </div>

        </motion.div>

        {/* Scroll down indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-8 text-text-muted hidden md:block"
        >
          <ChevronDown className="w-6 h-6" />
        </motion.div>
      </section>

      {/* About The Tech Grid Section */}
      <section ref={techGridRef} className="relative z-10 py-32 px-6 bg-primary overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 tech-card">
            <h2 className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-accent-1 via-text-main to-accent-2 mb-6">Redefining Venue Flow</h2>
            <p className="text-text-muted text-lg max-w-2xl mx-auto">Our stack uses advanced spatial algorithms and real-time density mapping to route thousands of users efficiently.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div className="glass-panel p-8 tech-card" whileHover={{ y: -5 }}>
              <Map className="w-10 h-10 text-accent-1 mb-6" />
              <h3 className="text-xl font-bold text-text-main mb-3">Live Heatmaps</h3>
              <p className="text-text-muted">We project realtime D3 node interpolations representing exactly where congestion lives.</p>
            </motion.div>

            <motion.div className="glass-panel p-8 tech-card" whileHover={{ y: -5 }}>
              <Zap className="w-10 h-10 text-accent-2 mb-6" />
              <h3 className="text-xl font-bold text-text-main mb-3">AI Path Routing</h3>
              <p className="text-text-muted">Users get immediate push notification suggestions for alternative gates and queues.</p>
            </motion.div>

            <motion.div className="glass-panel p-8 tech-card" whileHover={{ y: -5 }}>
              <Activity className="w-10 h-10 text-accent-3 mb-6" />
              <h3 className="text-xl font-bold text-text-main mb-3">Predictive Flow</h3>
              <p className="text-text-muted">Using historical event data to warn staff of chokepoints before they even happen.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Impact & Testimonials Section */}
      <section ref={impactRef} className="relative z-10 py-32 px-6 bg-neutral border-y border-white/5 overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          <div className="impact-text">
            <h2 className="text-3xl md:text-5xl font-bold text-text-main mb-6">
              Empowering the modern <span className="text-accent-1">fan experience.</span>
            </h2>
            <p className="text-lg text-text-muted mb-8 leading-relaxed">
              When users aren't waiting in 40 minute lines for merchandise, they are enjoying the game. Revenue goes up, safety increases, and everyone wins.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="impact-stat">
                <p className="text-4xl font-bold text-accent-2 mb-2">40%</p>
                <p className="text-sm text-text-muted">Reduction in wait times at main food courts.</p>
              </div>
              <div className="impact-stat">
                <p className="text-4xl font-bold text-accent-3 mb-2">Wait 0</p>
                <p className="text-sm text-text-muted">Target wait times for VIP ticketing tiers.</p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="glass-card p-6 border-white/10 hover:border-accent-1/50 transition-colors impact-testimonial">
              <div className="flex items-center space-x-1 mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 text-gold fill-gold" />)}
              </div>
              <p className="text-text-main italic mb-4">"As a venue manager, this level of visibility over 50,000 attendees changes the game completely. It's like having a god-view of the stadium."</p>
              <p className="text-sm font-bold text-accent-3">— Sarah Jenkins, Operations</p>
            </div>

            <div className="glass-card p-6 border-white/10 hover:border-accent-2/50 transition-colors ml-0 lg:ml-12 impact-testimonial">
              <div className="flex items-center space-x-1 mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 text-gold fill-gold" />)}
              </div>
              <p className="text-text-main italic mb-4">"I used VenueFlow at the finals, got a notification about a secret merch stand with zero line. Best app ever."</p>
              <p className="text-sm font-bold text-accent-2">— Tom M., Season Ticket Holder</p>
            </div>
          </div>

        </div>
      </section>

      {/* Final CTA */}
      <section className="relative z-10 py-32 px-6 flex flex-col items-center justify-center text-center bg-espresso">
        <h2 className="text-4xl md:text-6xl font-bold text-text-on-dark mb-8">Ready to skip the line?</h2>
        <button
          onClick={() => navigate('/auth')}
          className="px-10 py-5 bg-accent-1 text-pure-white font-bold text-xl rounded-2xl hover:bg-neutral hover:text-text-main transition-all hover:scale-105 shadow-lg"
        >
          Create Your Profile
        </button>
      </section>

    </div>
  );
}
