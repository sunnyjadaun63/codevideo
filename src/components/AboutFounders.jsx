import React, { useState } from 'react';
import {
  Users,
  ShieldCheck,
  Clock,
  CheckCircle2,
  Sparkles,
  Code2,
  MessageSquare,
  Mail,
  Phone,
  Copy,
  Check,
  Layers,
  Zap,
  Cpu,
  Award,
  Terminal
} from 'lucide-react';
// PLACE 4 VIDEO: Founders Engineering & Deployment Lab
import foundersVideo from '../assets/hero-4.mp4';

export default function AboutFounders() {
  const [copiedEmail, setCopiedEmail] = useState(null);

  const copyToClipboard = (text, identifier) => {
    navigator.clipboard.writeText(text);
    setCopiedEmail(identifier);
    setTimeout(() => {
      setCopiedEmail(null);
    }, 2500);
  };

  const pillars = [
    {
      icon: Users,
      iconBg: "bg-orange-100 text-orange-600",
      title: "Direct Founder Access",
      subtitle: "No middle-management delays or lost requirements in translation.",
      description: "You work directly with Krishna Gopal and Sunny Jadaun from architecture planning to live production rollout. Rapid decision-making and instant answers via direct WhatsApp and phone channels."
    },
    {
      icon: ShieldCheck,
      iconBg: "bg-blue-100 text-blue-600",
      title: "Production-Ready Code & Clean Security",
      subtitle: "Enterprise-grade performance, top Google Lighthouse scores, and zero bloat.",
      description: "Every codebase is written to scale smoothly under heavy user traffic, with modular architecture, strict data sanitization, SSL encryption, and high uptime cloud hosting."
    },
    {
      icon: Clock,
      iconBg: "bg-emerald-100 text-emerald-600",
      title: "Post-Launch Maintenance & Scaling Support",
      subtitle: "We don't disappear after deployment. We stay as your technical growth partner.",
      description: "From routine security patches and server optimizations to adding new payment channels and automated billing features as your revenue grows."
    }
  ];

  const techStack = [
    { name: "Three.js & 3D Web", category: "Interactive 3D Graphics", icon: "🌐" },
    { name: "React & React Native", category: "Web & Mobile Apps", icon: "⚛️" },
    { name: "AI & Smart Automations", category: "AI-Driven Engineering", icon: "🤖" },
    { name: "WordPress & Custom PHP", category: "CMS & Backend Engines", icon: "⚡" },
    { name: "Webflow Production", category: "Visual Development", icon: "🌊" },
    { name: "Figma UI/UX & Graphics", category: "Design Systems & Assets", icon: "🎨" },
    { name: "Video Scroll Systems", category: "Cinematic Experiences", icon: "🎬" },
    { name: "AWS & Cloud Deployments", category: "Scalable Infrastructure", icon: "☁️" }
  ];

  return (
    <section id="about" className="py-20 md:py-28 bg-slate-50 border-t border-b border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Top Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white border border-slate-200 text-slate-700 text-xs font-bold uppercase tracking-wider mb-3">
            <Users className="w-3.5 h-3.5 text-orange-600" />
            Why Codovix
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight leading-tight">
            Led by Krishna Gopal &amp; Sunny Jadaun
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            <em>"4+ years of hands-on software development and digital growth for enterprises and local market leaders."</em>
          </p>
        </div>

        {/* Founders Cards Grid with Embedded Place 4 Video Card */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 max-w-5xl mx-auto">

          {/* Sunny Jadaun */}
          <div className="bg-white rounded-2xl p-7 sm:p-8 border border-slate-200 shadow-subtle hover:shadow-card hover:border-slate-300 transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-13 h-13 rounded-2xl bg-orange-600 text-white font-mono font-bold text-xl flex items-center justify-center shadow-md">
                    SJ
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">Sunny Jadaun</h3>
                    <p className="text-xs font-semibold text-orange-600">Co-Founder &bull; Full-Stack, 3D &amp; AI Architect</p>
                  </div>
                </div>
                <span className="px-2.5 py-1 text-[11px] font-semibold bg-orange-50 text-orange-700 rounded-full border border-orange-200 shrink-0">
                  Full-Stack &amp; AI
                </span>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                Expert in end-to-end full-stack development, cloud deployment, and cross-platform mobile apps. Pioneer in <strong>interactive 3D web experiences using Three.js</strong>, <strong>AI-driven development &amp; workflows</strong>, high-end <strong>video editing</strong>, and <strong>immersive video-scrollable interactive websites</strong>.
              </p>

              {/* Skill Tags */}
              <div className="flex flex-wrap gap-1.5 mb-6">
                {['Full-Stack Dev', 'Cloud Deployment', 'Mobile Apps (iOS/Android)', 'Three.js & 3D Web', 'AI-Driven Dev', 'Video Editing', 'Video Scroll Websites'].map((tag, i) => (
                  <span key={i} className="px-2 py-0.5 text-[10px] font-semibold bg-slate-100 text-slate-700 rounded-md border border-slate-200">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <button
                onClick={() => copyToClipboard('sunnyjadaun63@gmail.com', 'sj')}
                className="inline-flex items-center gap-1.5 text-xs text-slate-600 hover:text-slate-900 font-mono bg-slate-50 hover:bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200 transition-colors"
                title="Click to copy email"
              >
                {copiedEmail === 'sj' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-emerald-700 font-sans font-bold">Email Copied!</span>
                  </>
                ) : (
                  <>
                    <Mail className="w-3.5 h-3.5 text-slate-400" />
                    <span className="truncate max-w-[170px]">sunnyjadaun63@gmail.com</span>
                    <Copy className="w-3 h-3 text-slate-400" />
                  </>
                )}
              </button>

              <a
                href="https://wa.me/919045452420?text=Hi%20Sunny%20Jadaun%2C%20I%20want%20to%20discuss%20a%20fullstack%20%2F%203D%20%2F%20app%20project"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold text-emerald-600 hover:text-emerald-700 inline-flex items-center gap-1 bg-emerald-50 px-2.5 py-1.5 rounded-lg border border-emerald-200/80 hover:bg-emerald-100 transition-colors"
              >
                <MessageSquare className="w-3 h-3" />
                <span>Chat</span>
              </a>
            </div>
          </div>

          {/* Krishna Gopal */}
          <div className="bg-white rounded-2xl p-7 sm:p-8 border border-slate-200 shadow-subtle hover:shadow-card hover:border-slate-300 transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-13 h-13 rounded-2xl bg-slate-900 text-orange-400 font-mono font-bold text-xl flex items-center justify-center border border-slate-800 shadow-md">
                    KG
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">Krishna Gopal</h3>
                    <p className="text-xs font-semibold text-orange-600">Co-Founder &bull; Web Engineering &amp; UI/UX Lead</p>
                  </div>
                </div>
                <span className="px-2.5 py-1 text-[11px] font-semibold bg-blue-50 text-blue-700 rounded-full border border-blue-200 shrink-0">
                  WordPress &amp; UI/UX
                </span>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                Mastery in <strong>WordPress development, custom PHP engineering</strong>, and modern <strong>Webflow</strong> production architectures. Extensive hands-on experience in <strong>Figma UI/UX design, visual systems &amp; graphic design</strong>, translating brand concepts into polished digital experiences.
              </p>

              {/* Skill Tags */}
              <div className="flex flex-wrap gap-1.5 mb-6">
                {['WordPress Custom Dev', 'PHP Engineering', 'Webflow Specialist', 'Figma UI/UX Design', 'Graphic Design & Branding', 'Visual Systems', 'CMS Architecture'].map((tag, i) => (
                  <span key={i} className="px-2 py-0.5 text-[10px] font-semibold bg-slate-100 text-slate-700 rounded-md border border-slate-200">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <button
                onClick={() => copyToClipboard('gopalsaraswat9675@gmail.com', 'kg')}
                className="inline-flex items-center gap-1.5 text-xs text-slate-600 hover:text-slate-900 font-mono bg-slate-50 hover:bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200 transition-colors"
                title="Click to copy email"
              >
                {copiedEmail === 'kg' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-emerald-700 font-sans font-bold">Email Copied!</span>
                  </>
                ) : (
                  <>
                    <Mail className="w-3.5 h-3.5 text-slate-400" />
                    <span className="truncate max-w-[170px]">gopalsaraswat9675@gmail.com</span>
                    <Copy className="w-3 h-3 text-slate-400" />
                  </>
                )}
              </button>

              <a
                href="https://wa.me/919045452420?text=Hi%20Krishna%20Gopal%2C%20I%20want%20to%20discuss%20a%20WordPress%20%2F%20PHP%20%2F%20UI%2FUX%20project"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold text-emerald-600 hover:text-emerald-700 inline-flex items-center gap-1 bg-emerald-50 px-2.5 py-1.5 rounded-lg border border-emerald-200/80 hover:bg-emerald-100 transition-colors"
              >
                <MessageSquare className="w-3 h-3" />
                <span>Chat</span>
              </a>
            </div>
          </div>

        </div>

        {/* PLACE 4 VIDEO: Engineering Lab & Deployment Telemetry Banner */}
        <div className="mb-16 rounded-2xl bg-slate-900 border border-slate-800 p-6 sm:p-8 text-white overflow-hidden relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">

            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-orange-500/20 text-orange-400 text-xs font-mono mb-3">
                <Terminal className="w-3.5 h-3.5" />
                <span>Founders Active Production Lab</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                Hands-On Code Quality, 3D WebGL Shaders &amp; High-Availability Infrastructure
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                Every project is architected, reviewed, and deployed directly by Sunny Jadaun and Krishna Gopal with zero outsourcing.
              </p>
              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 font-mono">
                <span className="text-emerald-400 font-bold">&check; 100% In-House Dev</span>
                <span>&bull;</span>
                <span>&check; Clean Git Commits</span>
                <span>&bull;</span>
                <span>&check; Real-Time WhatsApp Updates</span>
              </div>
            </div>

            {/* Place 4 Video Container */}
            <div className="lg:col-span-4 relative h-44 rounded-xl overflow-hidden bg-slate-950 border border-slate-700 shadow-md">
              <video
                src={foundersVideo}
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                className="w-full h-full object-cover object-center opacity-85"
              >
                <source src="/assets/hero-video.mp4" type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-2 left-2.5 text-[10px] font-mono text-orange-300 bg-slate-950/80 px-2 py-0.5 rounded border border-orange-500/20">
                {/* &lt;Place-4-Video : Tech Lab&gt; */}
              </div>
            </div>

          </div>
        </div>

        {/* 3 Key Pillars Grid */}
        <div className="mb-16">
          <div className="text-center mb-8">
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
              The 3 Pillars of Our Working Philosophy
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">Why Indian and global businesses trust Codovix for mission-critical software.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-7 border border-slate-200 shadow-subtle hover:border-slate-300 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className={`w-12 h-12 rounded-xl ${pillar.iconBg} flex items-center justify-center mb-5`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <h4 className="text-lg font-bold text-slate-900 mb-2">{pillar.title}</h4>
                    <p className="text-xs font-semibold text-orange-600 mb-3">{pillar.subtitle}</p>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{pillar.description}</p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2 text-xs font-semibold text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Included in every engagement</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Modern Tech Stack Wall */}
        <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-subtle">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-100">
            <div>
              <h4 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Terminal className="w-4 h-4 text-orange-600" />
                Modern, Enterprise-Grade Technology Stack
              </h4>
              <p className="text-xs text-slate-500">We engineer with modern, battle-tested toolchains for extreme speed and scalability.</p>
            </div>
            <span className="text-xs font-mono bg-slate-100 text-slate-700 px-3 py-1 rounded-full shrink-0 border border-slate-200">
              Zero Legacy Bloat
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {techStack.map((tech, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-slate-50 hover:bg-slate-100/80 border border-slate-100 transition-colors">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm">{tech.icon}</span>
                  <span className="text-xs font-bold text-slate-900 truncate">{tech.name}</span>
                </div>
                <p className="text-[10px] text-slate-500 truncate">{tech.category}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
