import React, { useRef, useState, useEffect } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Layers,
  Zap,
  ShieldCheck,
  MessageSquare,
  Code2,
  Cpu,
  Activity,
  Play,
  VolumeX,
  Volume2
} from 'lucide-react';
import heroVideo from '../assets/hero-video.mp4';

export default function Hero() {
  const videoRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);
  const [videoLoaded, setVideoLoaded] = useState(false);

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
    <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-white">
      {/* Background Subtle Grids and Glow */}
      <div className="absolute inset-0 bg-grid-slate pointer-events-none opacity-80" />
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-20 left-1/4 w-96 h-96 bg-radial-glow pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* ================= LEFT COLUMN: High-Converting Copy & CTAs ================= */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">

            {/* Status Badge: ✦ 4+ Years of Proven Digital Craftsmanship */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100/90 border border-slate-200/90 text-slate-800 text-xs sm:text-sm font-semibold mb-6 shadow-subtle animate-in fade-in slide-in-from-bottom-3 duration-500">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
              </span>
              {/* <span className="font-bold text-slate-900">✦ 4+ Years of Proven Digital Craftsmanship</span> */}
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-slate-950 leading-[1.12] sm:leading-[1.12] mb-6">
              Building High-Impact Digital Systems &amp; Websites For{' '}
              <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-orange-600 via-orange-500 to-amber-600">
                Growing Businesses.
              </span>
            </h1>

            {/* Subtext */}
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mb-8 font-normal">
              We handle the entire tech side—<strong className="text-slate-800 font-semibold">custom websites</strong>, <strong className="text-slate-800 font-semibold">mobile apps</strong>, <strong className="text-slate-800 font-semibold">ERPs</strong>, and <strong className="text-slate-800 font-semibold">WhatsApp-integrated catalogs</strong>. Test us first with a zero-cost sample prototype.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto mb-10">
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); scrollTo('#contact'); }}
                className="px-7 py-3.5 text-base font-bold text-white bg-orange-600 hover:bg-orange-500 active:bg-orange-700 rounded-xl shadow-brand hover:shadow-lg transition-all flex items-center justify-center gap-2.5 group"
              >
                <Sparkles className="w-4 h-4 text-orange-200 group-hover:rotate-12 transition-transform" />
                <span>Claim Your Free Sample Demo</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#portfolio"
                onClick={(e) => { e.preventDefault(); scrollTo('#portfolio'); }}
                className="px-6 py-3.5 text-base font-semibold text-slate-700 hover:text-slate-950 bg-white hover:bg-slate-50 border border-slate-300 hover:border-slate-400 rounded-xl shadow-subtle transition-all flex items-center justify-center gap-2"
              >
                <span>Explore Live Projects ↓</span>
                <span className="px-2 py-0.5 text-xs font-bold bg-slate-100 text-slate-700 rounded-md">11 Live</span>
              </a>
            </div>

            {/* Quick Trust Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 pt-6 border-t border-slate-200/80 w-full">
              <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200/70 shadow-subtle">
                <div className="w-7 h-7 rounded-lg bg-emerald-100 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900">100% Free Initial Demo</div>
                  <div className="text-[11px] text-slate-500">Working visual concept</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200/70 shadow-subtle">
                <div className="w-7 h-7 rounded-lg bg-orange-100 flex items-center justify-center shrink-0">
                  <MessageSquare className="w-4 h-4 text-orange-600" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900">Direct Founders</div>
                  <div className="text-[11px] text-slate-500">Zero middle-man lag</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200/70 shadow-subtle">
                <div className="w-7 h-7 rounded-lg bg-blue-100 flex items-center justify-center shrink-0">
                  <Code2 className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900">Production-Ready</div>
                  <div className="text-[11px] text-slate-500">Clean, fast &amp; secure</div>
                </div>
              </div>
            </div>

          </div>


          {/* ================= RIGHT COLUMN: Video Integration & Floating UI ================= */}
          <div className="lg:col-span-5 relative">

            {/* Ambient Background Glow Effect */}
            <div className="absolute -inset-2 bg-gradient-to-tr from-orange-500/20 via-amber-500/10 to-transparent rounded-3xl blur-2xl opacity-70 pointer-events-none" />

            {/* Video Container Framed Card */}
            <div className="relative rounded-3xl bg-slate-950 p-2 sm:p-2.5 border border-slate-200/80 shadow-2xl shadow-slate-300/40 group overflow-hidden">

              {/* Internal Screen Wrap */}
              <div className="relative rounded-2xl overflow-hidden bg-slate-900 aspect-video sm:aspect-square lg:aspect-[4/4.2] flex items-center justify-center">

                {/* HTML5 Video Element */}
                <video
                  ref={videoRef}
                  src={heroVideo}
                  autoPlay
                  loop
                  muted={isMuted}
                  playsInline
                  preload="auto"
                  onLoadedData={() => setVideoLoaded(true)}
                  className="w-full h-full object-cover object-center transform-gpu transition-transform duration-700 group-hover:scale-[1.02]"
                >
                  <source src="/assets/hero-video.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>

                {/* Subtle Gradient Shade Overlay at the Bottom for Text Contrast */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/30 pointer-events-none" />

                {/* Floating Overlay: Top-Right Glass Status Chip */}
                <div className="absolute top-4 right-4 z-20">
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-950/70 backdrop-blur-md border border-white/15 text-white text-xs font-mono shadow-lg">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
                    </span>
                    <span className="text-[11px] font-semibold text-emerald-300 tracking-wide">System Status: Live</span>
                  </div>
                </div>

                {/* Floating Overlay: Top-Left Subtle Tech Pill */}
                <div className="absolute top-4 left-4 z-20 hidden sm:block">
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-900/60 backdrop-blur-md border border-white/10 text-slate-300 text-[10px] font-mono">
                    <Cpu className="w-3 h-3 text-orange-400" />
                    <span>AI &amp; 3D Engine</span>
                  </div>
                </div>

                {/* Floating Overlay: Bottom-Left Free Prototype Mini Card */}
                <div className="absolute bottom-4 left-4 z-20 max-w-[240px]">
                  <div className="p-3 rounded-2xl bg-slate-950/85 backdrop-blur-md border border-white/15 text-white shadow-xl">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-6 h-6 rounded-lg bg-orange-600 flex items-center justify-center font-mono text-[11px] font-bold text-white shadow-sm">
                        &lt;x&gt;
                      </div>
                      <span className="text-xs font-bold text-white tracking-tight">Free Prototype Engine</span>
                    </div>
                    <p className="text-[10px] text-slate-300 leading-tight">
                      Functional UI concept ready in 48h with zero upfront cost.
                    </p>
                  </div>
                </div>

                {/* Floating Overlay: Bottom-Right Sound Toggle / Telemetry */}
                <div className="absolute bottom-4 right-4 z-20">
                  <button
                    onClick={toggleAudio}
                    aria-label={isMuted ? "Unmute video" : "Mute video"}
                    className="p-2.5 rounded-full bg-slate-900/80 hover:bg-slate-800 backdrop-blur-md border border-white/20 text-white transition-all hover:scale-105 active:scale-95 shadow-lg"
                    title={isMuted ? "Unmute audio" : "Mute audio"}
                  >
                    {isMuted ? (
                      <VolumeX className="w-4 h-4 text-slate-300" />
                    ) : (
                      <Volume2 className="w-4 h-4 text-orange-400 animate-pulse" />
                    )}
                  </button>
                </div>

              </div>

              {/* Bottom Subtle Status Bar */}
              <div className="mt-2 px-3 py-1.5 bg-slate-900/80 rounded-xl flex items-center justify-between text-[11px] text-slate-400 font-mono">
                <span className="flex items-center gap-1.5 text-slate-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
                  Codovix Engine 4.2
                </span>
                <span className="text-slate-400 text-[10px]">React • Three.js • Cloud</span>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
