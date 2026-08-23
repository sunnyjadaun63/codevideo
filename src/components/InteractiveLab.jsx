import React, { useState } from 'react';
import {
  Cpu,
  Sparkles,
  Layers,
  Globe,
  Video,
  Code2,
  ArrowRight,
  CheckCircle2,
  Zap,
  ShieldCheck,
  Maximize2
} from 'lucide-react';
// PLACE 2 VIDEO: 3D Three.js & AI Web Engineering Lab
import labVideo from '../assets/hero-video-2.mp4';

export default function InteractiveLab() {
  const [activeTab, setActiveTab] = useState('3d-web');

  const capabilities = [
    {
      id: '3d-web',
      name: 'Three.js & 3D Web',
      icon: Globe,
      badge: 'Interactive 3D',
      title: 'Cinematic 3D Web Experiences & Custom Three.js Engines',
      description: 'Transform passive visitors into high-engagement buyers with real-time 3D product visualizers, interactive shaders, and fluid WebGL rendering.',
      tags: ['Three.js', 'WebGL', '3D Asset Optimization', 'Interactive Shaders']
    },
    {
      id: 'video-scroll',
      name: 'Video-Scroll Websites',
      icon: Video,
      badge: 'Cinematic Flow',
      title: 'Scrubbable Video-Driven Storytelling & Apple-Style Scrollers',
      description: 'Engaging, frame-accurate canvas and video playback synced seamlessly with mouse scroll velocities, engineered by Sunny Jadaun.',
      tags: ['Video Scrubber Engine', 'Hardware Accelerated', 'Canvas Sync', 'High Frame Rate']
    },
    {
      id: 'ai-driven',
      name: 'AI-Driven Systems',
      icon: Cpu,
      badge: 'Automated Scale',
      title: 'AI Automation, Intelligent Workflows & Smart Agents',
      description: 'Integrate custom LLM pipelines, autonomous lead qualification bots, and automated digital operations directly into your business stack.',
      tags: ['OpenAI / Gemini API', 'Autonomous Agents', 'Automated Lead Routing', 'Smart Billing']
    },
    {
      id: 'fullstack-apps',
      name: 'Full-Stack & Mobile',
      icon: Code2,
      badge: 'Production Scale',
      title: 'High-Performance React & Mobile Applications (iOS / Android)',
      description: 'Production-ready code architecture, sub-second latency, robust state management, and enterprise cloud deployments on AWS and Cloudflare.',
      tags: ['React 18 / Next.js', 'React Native', 'AWS Cloud', 'PostgreSQL']
    }
  ];

  const currentCap = capabilities.find(c => c.id === activeTab) || capabilities[0];

  const scrollToContact = () => {
    const el = document.querySelector('#contact');
    if (el) {
      const offsetTop = el.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-20 md:py-28 bg-slate-950 text-white relative overflow-hidden border-t border-b border-slate-800">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-orange-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-orange-500/30 text-orange-400 text-xs font-mono uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Codovix Innovation Lab</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight">
            Next-Gen 3D, AI &amp; Interactive Engineering.
          </h2>
          <p className="mt-4 text-base text-slate-400 leading-relaxed">
            Led by <strong>Sunny Jadaun</strong> &amp; <strong>Krishna Gopal</strong> — We combine cutting-edge 3D graphics, video-scrolling engines, and AI automation to build standout digital systems.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          {capabilities.map((cap) => {
            const Icon = cap.icon;
            const isActive = activeTab === cap.id;
            return (
              <button
                key={cap.id}
                onClick={() => setActiveTab(cap.id)}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 whitespace-nowrap ${isActive
                    ? 'bg-orange-600 text-white shadow-brand scale-105'
                    : 'bg-slate-900/80 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800'
                  }`}
              >
                <Icon className="w-4 h-4" />
                <span>{cap.name}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Showcase Viewport (PLACE 2 VIDEO) */}
        <div className="rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0">

          {/* Left: Video Canvas (Place 2) */}
          <div className="lg:col-span-7 relative min-h-[340px] sm:min-h-[420px] bg-slate-950 flex items-center justify-center overflow-hidden group">

            {/* HTML5 Video Element (Place 2 Video: 3D/AI Lab Showcase) */}
            <video
              src={labVideo}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              className="w-full h-full object-cover object-center transform-gpu group-hover:scale-105 transition-transform duration-700 opacity-90"
            >
              <source src="/assets/hero-video.mp4" type="video/mp4" />
            </video>

            {/* Subtle Gradient & Glass Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/30 pointer-events-none" />

            {/* Floating Live Tag */}
            <div className="absolute top-4 left-4 z-10 flex items-center gap-2 px-3 py-1 rounded-lg bg-slate-950/80 backdrop-blur-md border border-white/15 text-xs text-slate-200 font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              <span>Interactive Model Active</span>
            </div>

            <div className="absolute bottom-4 left-4 z-10 flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-950/85 backdrop-blur-md border border-white/15 text-xs text-white">
              <span className="font-mono text-orange-400 font-bold">&lt;3D/AI&gt;</span>
              <span>Render Engine: Three.js WebGL</span>
            </div>
          </div>

          {/* Right: Capability Description & Action */}
          <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between bg-slate-900/90 border-t lg:border-t-0 lg:border-l border-slate-800">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-orange-500/20 text-orange-300 border border-orange-500/30">
                  {currentCap.badge}
                </span>
                <span className="text-xs text-slate-400 font-mono">Codovix Studio v4.2</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 leading-snug">
                {currentCap.title}
              </h3>

              <p className="text-sm text-slate-300 leading-relaxed mb-6 font-normal">
                {currentCap.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-8">
                {currentCap.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 text-xs font-mono text-slate-300 bg-slate-800/80 rounded-md border border-slate-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-slate-800 flex items-center justify-between">
              <span className="text-xs text-slate-400 font-medium">
                Want this built for your brand?
              </span>
              <button
                onClick={scrollToContact}
                className="px-5 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs shadow-brand transition-all flex items-center gap-1.5 group"
              >
                <span>Request Prototype</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
