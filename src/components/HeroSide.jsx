import React, { useRef, useState, useEffect } from 'react';
import { 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  MessageSquare, 
  Code2, 
  Cpu, 
  ShieldCheck, 
  Zap, 
  Volume2, 
  VolumeX,
  Layers,
  ChevronDown
} from 'lucide-react';
import heroSideVideo from '../assets/Hero-side.mp4';

export default function HeroSide() {
  const videoRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch((err) => {
        console.log("Autoplay was prevented:", err);
      });
    }
  }, []);

  const scrollTo = (id) => {
    const element = document.querySelector(id);
    if (element) {
      const offsetTop = element.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    }
  };

  const toggleAudio = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <section className="relative min-h-[92vh] sm:min-h-screen w-full flex items-center overflow-hidden bg-slate-950 text-white pt-24 pb-16">
      
      {/* ================= FULL-WIDTH BACKGROUND VIDEO (Character on Right) ================= */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        <video
          ref={videoRef}
          src={heroSideVideo}
          autoPlay
          loop
          muted={isMuted}
          playsInline
          preload="auto"
          className="w-full h-full object-cover object-right md:object-center transform-gpu opacity-95"
        >
          <source src="/assets/Hero-side.mp4" type="video/mp4" />
        </video>

        {/* Directional Gradient Scrim: Dark on Left for Text, Clear on Right for Character */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/70 to-transparent pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-slate-950/50 pointer-events-none" />
        <div className="absolute inset-0 bg-radial-glow opacity-30 pointer-events-none" />
      </div>

      {/* Top Floating Telemetry HUD */}
      <div className="absolute top-24 sm:top-28 left-0 right-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/80 backdrop-blur-md border border-orange-500/30 text-orange-300 text-xs font-semibold shadow-lg">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
            </span>
            <span>✦ 4+ Years of Proven Digital Craftsmanship</span>
          </div>

          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/80 backdrop-blur-md border border-emerald-500/30 text-white text-xs font-mono shadow-lg">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="text-[11px] text-emerald-300 font-semibold">3D AI Core : Online</span>
          </div>
        </div>
      </div>

      {/* ================= CONTENT OVERLAY (Left Aligned, Right Open for Character) ================= */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column (Width constrained to keep character completely visible on the right) */}
          <div className="lg:col-span-7 flex flex-col items-start text-left max-w-2xl">
            
            {/* Category Tag */}
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="px-3 py-1 rounded-md bg-orange-500/20 border border-orange-500/30 text-orange-300 text-xs font-mono font-bold uppercase tracking-wider">
                Full-Stack &bull; 3D Web &bull; AI
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-[56px] font-extrabold tracking-tight text-white leading-[1.12] sm:leading-[1.1] mb-6 drop-shadow-md">
              Building High-Impact Websites, Apps &amp;{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-orange-500 to-amber-300">
                3D Digital Systems.
              </span>
            </h1>

            {/* Sub-headline */}
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl mb-8 font-normal drop-shadow">
              We handle the entire tech side—from <strong className="text-white font-semibold">custom websites &amp; mobile apps</strong> to <strong className="text-white font-semibold">3D Three.js experiences</strong>, <strong className="text-white font-semibold">WhatsApp catalogs</strong>, and <strong className="text-white font-semibold">automated ERPs</strong>. Test us first with a zero-cost sample prototype.
            </p>

            {/* Action CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto mb-10">
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); scrollTo('#contact'); }}
                className="px-8 py-4 text-base font-bold text-white bg-orange-600 hover:bg-orange-500 active:bg-orange-700 rounded-xl shadow-brand hover:shadow-orange-600/40 hover:scale-[1.02] transition-all flex items-center justify-center gap-2.5 group"
              >
                <Sparkles className="w-4 h-4 text-orange-200 group-hover:rotate-12 transition-transform" />
                <span>Claim Your Free Sample Demo</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#portfolio"
                onClick={(e) => { e.preventDefault(); scrollTo('#portfolio'); }}
                className="px-6 py-4 text-base font-semibold text-white bg-slate-900/80 hover:bg-slate-800 backdrop-blur-md border border-white/20 hover:border-white/30 rounded-xl shadow-subtle transition-all flex items-center justify-center gap-2"
              >
                <span>Explore Live Projects</span>
                <span className="px-2 py-0.5 text-xs font-bold bg-orange-500/20 text-orange-300 border border-orange-500/30 rounded-md">11 Live</span>
              </a>
            </div>

            {/* Trust Badges Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full max-w-xl">
              <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-slate-900/80 backdrop-blur-md border border-white/10 shadow-lg">
                <div className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/30">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">100% Free Initial Demo</div>
                  <div className="text-[10px] text-slate-400">Zero upfront risk</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-slate-900/80 backdrop-blur-md border border-white/10 shadow-lg">
                <div className="w-8 h-8 rounded-lg bg-orange-500/20 text-orange-400 flex items-center justify-center shrink-0 border border-orange-500/30">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">Direct Founders</div>
                  <div className="text-[10px] text-slate-400">Zero middle-man lag</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-slate-900/80 backdrop-blur-md border border-white/10 shadow-lg">
                <div className="w-8 h-8 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center shrink-0 border border-blue-500/30">
                  <Code2 className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">Production-Ready</div>
                  <div className="text-[10px] text-slate-400">Clean &amp; secure</div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column is kept empty/transparent so the background video character stands out naturally! */}
          <div className="hidden lg:block lg:col-span-5 pointer-events-none" />

        </div>
      </div>

      {/* Bottom Floating Controls */}
      <div className="absolute bottom-6 left-0 right-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between text-xs text-slate-400">
          <button
            onClick={() => scrollTo('#overview')}
            className="flex items-center gap-1.5 hover:text-white transition-colors group"
          >
            <ChevronDown className="w-4 h-4 text-orange-400 group-hover:translate-y-0.5 transition-transform animate-bounce" />
            <span className="text-[11px] font-mono uppercase tracking-wider">Scroll To Explore Architecture</span>
          </button>

          <button
            onClick={toggleAudio}
            aria-label={isMuted ? "Unmute sound" : "Mute sound"}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/70 hover:bg-slate-900 backdrop-blur-md border border-white/15 text-slate-300 hover:text-white transition-all text-xs"
          >
            {isMuted ? (
              <>
                <VolumeX className="w-3.5 h-3.5" />
                <span className="text-[11px]">Unmute Audio</span>
              </>
            ) : (
              <>
                <Volume2 className="w-3.5 h-3.5 text-orange-400 animate-pulse" />
                <span className="text-[11px] text-orange-300">Audio Playing</span>
              </>
            )}
          </button>
        </div>
      </div>

    </section>
  );
}
