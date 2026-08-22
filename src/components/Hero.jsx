import React from 'react';
import { 
  ArrowRight, 
  CheckCircle2, 
  Sparkles, 
  Layers, 
  Zap, 
  ShieldCheck, 
  Smartphone, 
  Globe, 
  Terminal, 
  MessageSquare,
  TrendingUp,
  Activity,
  Code2
} from 'lucide-react';

export default function Hero() {
  const scrollTo = (id) => {
    const element = document.querySelector(id);
    if (element) {
      const offsetTop = element.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    }
  };

  return (
    <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-white">
      {/* Background Subtle Grids and Glow */}
      <div className="absolute inset-0 bg-grid-slate pointer-events-none opacity-80" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-radial-glow pointer-events-none" />
      
      {/* Top subtle badge decorative border */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          
          {/* Badge: ✦ 4+ Years of Proven Digital Craftsmanship */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-50/80 border border-orange-200/90 text-orange-800 text-xs sm:text-sm font-semibold mb-6 shadow-sm animate-in fade-in slide-in-from-bottom-3 duration-500">
            <Sparkles className="w-4 h-4 text-orange-600 animate-spin" style={{ animationDuration: '8s' }} />
            <span>✦ 4+ Years of Proven Digital Craftsmanship</span>
            <span className="hidden sm:inline text-orange-300">•</span>
            <span className="hidden sm:inline text-orange-700 font-medium">Enterprise & Growing Brands</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-950 leading-[1.15] sm:leading-[1.12] mb-6">
            Building High-Impact Websites, Apps &amp; Digital Systems For{' '}
            <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-orange-600 via-orange-500 to-amber-600">
              Growing Businesses.
            </span>
          </h1>

          {/* Sub-headline */}
          <p className="text-base sm:text-lg lg:text-xl text-slate-600 leading-relaxed max-w-3xl mb-8 font-normal">
            We handle the end-to-end tech—from <span className="font-semibold text-slate-800">custom software &amp; mobile apps</span> to <span className="font-semibold text-slate-800">WhatsApp-integrated catalogs</span> and <span className="font-semibold text-slate-800">automated billing systems</span>—so you can scale your business without tech friction.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center gap-3.5 w-full sm:w-auto mb-10">
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); scrollTo('#contact'); }}
              className="w-full sm:w-auto px-7 py-3.5 text-base font-bold text-white bg-orange-600 hover:bg-orange-500 active:bg-orange-700 rounded-xl shadow-brand hover:shadow-lg transition-all flex items-center justify-center gap-2.5 group"
            >
              <span>Claim Your Free Sample Demo</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href="#portfolio"
              onClick={(e) => { e.preventDefault(); scrollTo('#portfolio'); }}
              className="w-full sm:w-auto px-6 py-3.5 text-base font-semibold text-slate-700 hover:text-slate-950 bg-white hover:bg-slate-50 border border-slate-300 hover:border-slate-400 rounded-xl shadow-subtle transition-all flex items-center justify-center gap-2"
            >
              <span>Explore Live Projects ↓</span>
              <span className="px-2 py-0.5 text-xs font-bold bg-slate-100 text-slate-700 rounded-md">11 Live</span>
            </a>
          </div>

          {/* Trust Badges Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-6 pt-4 border-t border-slate-200/80 w-full max-w-3xl text-left">
            <div className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-slate-50/70 border border-slate-100">
              <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              </div>
              <div>
                <div className="text-xs font-bold text-slate-900">100% Free Initial Sample</div>
                <div className="text-[11px] text-slate-500">Working visual prototype first</div>
              </div>
            </div>

            <div className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-slate-50/70 border border-slate-100">
              <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center shrink-0">
                <Layers className="w-4 h-4 text-orange-600" />
              </div>
              <div>
                <div className="text-xs font-bold text-slate-900">11+ Live Deployments</div>
                <div className="text-[11px] text-slate-500">Real production applications</div>
              </div>
            </div>

            <div className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-slate-50/70 border border-slate-100">
              <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                <MessageSquare className="w-4 h-4 text-blue-600" />
              </div>
              <div>
                <div className="text-xs font-bold text-slate-900">Direct WhatsApp Access</div>
                <div className="text-[11px] text-slate-500">Zero middle-management lag</div>
              </div>
            </div>
          </div>

        </div>

        {/* Enterprise Tech & Architecture Showcase Mockup */}
        <div className="mt-14 max-w-5xl mx-auto">
          <div className="rounded-2xl border border-slate-200/90 bg-slate-900 text-white shadow-2xl overflow-hidden">
            {/* Window Top Bar */}
            <div className="px-4 py-3 bg-slate-950/80 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                <span className="ml-2 font-mono text-xs text-slate-400">codovix-core-engine :: production_v4.2.0</span>
              </div>
              <div className="hidden sm:flex items-center gap-3 text-xs text-slate-400 font-mono">
                <span className="inline-flex items-center gap-1 text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                  99.98% Uptime
                </span>
                <span>•</span>
                <span>Latency: 24ms</span>
              </div>
            </div>

            {/* Content Grid: Code + Realtime Metrics */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
              {/* Left Code Mockup */}
              <div className="lg:col-span-7 p-5 sm:p-6 font-mono text-xs sm:text-sm bg-slate-900/90 text-slate-300 border-b lg:border-b-0 lg:border-r border-slate-800">
                <div className="flex items-center justify-between text-slate-500 pb-3 mb-3 border-b border-slate-800 text-xs">
                  <span className="flex items-center gap-1.5"><Code2 className="w-3.5 h-3.5 text-orange-400" /> deployEngine.ts</span>
                  <span className="text-[11px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded">TypeScript 5.0</span>
                </div>
                <div className="space-y-1.5 leading-relaxed text-slate-300">
                  <p><span className="text-purple-400">import</span> &#123; <span className="text-amber-300">EnterpriseApp</span>, <span className="text-amber-300">WhatsAppPipeline</span> &#125; <span className="text-purple-400">from</span> <span className="text-emerald-300">'@codovix/core'</span>;</p>
                  <p><span className="text-slate-500">// Initialize client tailored stack with zero upfront risk</span></p>
                  <p><span className="text-purple-400">export const</span> <span className="text-blue-400">clientArchitecture</span> = <span className="text-purple-400">async</span> () =&gt; &#123;</p>
                  <p className="pl-4"><span className="text-purple-400">const</span> prototype = <span className="text-purple-400">await</span> <span className="text-blue-300">buildFreeSampleDemo</span>(&#123;</p>
                  <p className="pl-8 text-slate-400">turnaround: <span className="text-emerald-300">'48-hours'</span>,</p>
                  <p className="pl-8 text-slate-400">mobileFirst: <span className="text-orange-400">true</span>,</p>
                  <p className="pl-8 text-slate-400">whatsAppInquiryEngine: <span className="text-orange-400">true</span>,</p>
                  <p className="pl-8 text-slate-400">billingAndERPSync: <span className="text-orange-400">true</span>,</p>
                  <p className="pl-4">&#125;);</p>
                  <p className="pl-4"><span className="text-purple-400">return</span> prototype.<span className="text-blue-300">shipToProduction</span>();</p>
                  <p>&#125;;</p>
                </div>
              </div>

              {/* Right Live Dashboard Metrics */}
              <div className="lg:col-span-5 p-5 sm:p-6 bg-slate-950 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Production Telemetry</span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800 font-mono">Live Systems</span>
                  </div>

                  <div className="space-y-3">
                    <div className="p-3 rounded-lg bg-slate-900 border border-slate-800">
                      <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                        <span className="flex items-center gap-1.5"><Zap className="w-3.5 h-3.5 text-amber-400" /> Google Lighthouse Score</span>
                        <span className="text-emerald-400 font-bold font-mono">99 / 100</span>
                      </div>
                      <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-gradient-to-r from-emerald-500 to-teal-400 h-full rounded-full" style={{ width: '99%' }} />
                      </div>
                    </div>

                    <div className="p-3 rounded-lg bg-slate-900 border border-slate-800">
                      <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                        <span className="flex items-center gap-1.5"><Globe className="w-3.5 h-3.5 text-blue-400" /> Live Enterprise Portals</span>
                        <span className="text-blue-400 font-bold font-mono">11 Active Clients</span>
                      </div>
                      <div className="text-[11px] text-slate-400">Avro, Mobatime, DigiWholesale &amp; more</div>
                    </div>

                    <div className="p-3 rounded-lg bg-slate-900 border border-slate-800">
                      <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                        <span className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-orange-400" /> Direct Founder Support</span>
                        <span className="text-orange-400 font-bold font-mono">&lt; 15 min reply</span>
                      </div>
                      <div className="text-[11px] text-slate-400">Krishna Gopal &amp; Sunny Jadaun</div>
                    </div>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                  <span>Stack: React + Node + AWS</span>
                  <a href="#portfolio" onClick={(e) => { e.preventDefault(); scrollTo('#portfolio'); }} className="text-orange-400 hover:text-orange-300 font-semibold flex items-center gap-1">
                    View Portfolio &rarr;
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
