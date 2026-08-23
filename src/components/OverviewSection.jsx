import React, { useRef, useState } from 'react';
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
  Globe,
  Terminal,
  Activity
} from 'lucide-react';
import heroVideo from '../assets/hero-video.mp4';

export default function OverviewSection() {
  const scrollTo = (id) => {
    const element = document.querySelector(id);
    if (element) {
      const offsetTop = element.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    }
  };

  return (
    <section id="overview" className="relative py-20 md:py-28 overflow-hidden bg-white border-b border-slate-200/80">
      {/* Background Subtle Grids */}
      <div className="absolute inset-0 bg-grid-slate pointer-events-none opacity-80" />
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          
          {/* Left Column: Enterprise Strategy & Deep Value */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100/90 border border-slate-200/90 text-slate-800 text-xs sm:text-sm font-semibold mb-5 shadow-subtle">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
              </span>
              <span className="font-bold text-slate-900">✦ End-to-End Software Architecture</span>
            </div>

            {/* Section Headline */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-950 leading-[1.15] mb-5">
              Building High-Impact Digital Systems &amp; Websites For{' '}
              <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-orange-600 via-orange-500 to-amber-600">
                Growing Businesses.
              </span>
            </h2>

            {/* Subtext */}
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mb-8 font-normal">
              We handle the entire tech side—<strong className="text-slate-800 font-semibold">custom websites</strong>, <strong className="text-slate-800 font-semibold">mobile apps</strong>, <strong className="text-slate-800 font-semibold">ERPs</strong>, and <strong className="text-slate-800 font-semibold">WhatsApp-integrated catalogs</strong>. Test us first with a zero-cost sample prototype.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto mb-10">
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); scrollTo('#contact'); }}
                className="px-7 py-3.5 text-sm sm:text-base font-bold text-white bg-orange-600 hover:bg-orange-500 active:bg-orange-700 rounded-xl shadow-brand hover:shadow-lg transition-all flex items-center justify-center gap-2.5 group"
              >
                <Sparkles className="w-4 h-4 text-orange-200 group-hover:rotate-12 transition-transform" />
                <span>Claim Your Free Sample Demo</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#portfolio"
                onClick={(e) => { e.preventDefault(); scrollTo('#portfolio'); }}
                className="px-6 py-3.5 text-sm sm:text-base font-semibold text-slate-700 hover:text-slate-950 bg-white hover:bg-slate-50 border border-slate-300 hover:border-slate-400 rounded-xl shadow-subtle transition-all flex items-center justify-center gap-2"
              >
                <span>Explore Live Projects ↓</span>
                <span className="px-2 py-0.5 text-xs font-bold bg-slate-100 text-slate-700 rounded-md">11 Live</span>
              </a>
            </div>

            {/* Trust Cards Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 pt-6 border-t border-slate-200/80 w-full">
              <div className="flex items-center gap-2.5 px-3.5 py-3 rounded-xl bg-slate-50 border border-slate-200/70 shadow-subtle">
                <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900">100% Free Initial Demo</div>
                  <div className="text-[11px] text-slate-500">Working visual concept</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5 px-3.5 py-3 rounded-xl bg-slate-50 border border-slate-200/70 shadow-subtle">
                <div className="w-8 h-8 rounded-lg bg-orange-100 flex items-center justify-center shrink-0">
                  <MessageSquare className="w-4 h-4 text-orange-600" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900">Direct Founders</div>
                  <div className="text-[11px] text-slate-500">Zero middle-man lag</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5 px-3.5 py-3 rounded-xl bg-slate-50 border border-slate-200/70 shadow-subtle">
                <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center shrink-0">
                  <Code2 className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900">Production-Ready</div>
                  <div className="text-[11px] text-slate-500">Clean, fast &amp; secure</div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Robot 3D Engine Card */}
          <div className="lg:col-span-5 relative">
            <div className="absolute -inset-2 bg-gradient-to-tr from-orange-500/20 via-amber-500/10 to-transparent rounded-3xl blur-2xl opacity-70 pointer-events-none" />

            <div className="relative rounded-3xl bg-slate-950 p-2 sm:p-2.5 border border-slate-200/80 shadow-2xl shadow-slate-300/40 group overflow-hidden">
              
              <div className="relative rounded-2xl overflow-hidden bg-slate-900 aspect-video sm:aspect-square lg:aspect-[4/4.2] flex items-center justify-center">
                
                <video
                  src={heroVideo}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  className="w-full h-full object-cover object-center transform-gpu transition-transform duration-700 group-hover:scale-[1.02]"
                >
                  <source src="/assets/hero-video.mp4" type="video/mp4" />
                </video>

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/30 pointer-events-none" />

                {/* Overlays */}
                <div className="absolute top-4 right-4 z-20">
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-950/70 backdrop-blur-md border border-white/15 text-white text-xs font-mono shadow-lg">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
                    </span>
                    <span className="text-[11px] font-semibold text-emerald-300 tracking-wide">System Status: Live</span>
                  </div>
                </div>

                <div className="absolute top-4 left-4 z-20 hidden sm:block">
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-900/60 backdrop-blur-md border border-white/10 text-slate-300 text-[10px] font-mono">
                    <Cpu className="w-3 h-3 text-orange-400" />
                    <span>AI &amp; 3D Engine</span>
                  </div>
                </div>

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
              </div>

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
