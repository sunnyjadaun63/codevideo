import React from 'react';
import {
  Smartphone,
  Sparkles,
  Cpu,
  CheckCircle2,
  ArrowRight,
  MessageSquare,
  Zap,
  Database,
  LineChart,
  Code2,
  ShieldCheck,
  ShoppingBag,
  Play
} from 'lucide-react';
// PLACE 3 VIDEO: Services Featured 3D & Mobile App Architecture Preview
import servicesVideo from '../assets/hero-5.mp4';

export default function Services() {
  const scrollToContact = (serviceName) => {
    const contactSection = document.querySelector('#contact');
    if (contactSection) {
      const offsetTop = contactSection.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    }
  };

  const services = [
    {
      id: "custom-dev",
      badge: "Core Engineering",
      badgeColor: "bg-blue-50 text-blue-700 border-blue-200",
      icon: Smartphone,
      iconBg: "bg-blue-50 text-blue-600",
      title: "Custom Websites, 3D Web & Mobile Apps",
      subtitle: "Lightning-fast, mobile-first architectures with Three.js graphics and direct customer funnels.",
      highlights: [
        "Fast, mobile-first, high-converting architectures built with modern React, Next.js & React Native.",
        "Interactive 3D Three.js visualizers & Apple-style video-scrollable interactive websites.",
        "Direct WhatsApp Inquiry integration enabling 1-click customer chats and rapid order closures.",
        "End-to-end payment gateway integrations (Razorpay, Stripe, UPI, Cards)."
      ],
      tagline: "Speed, responsiveness & modern user experience."
    },
    {
      id: "free-prototype",
      badge: "Zero-Risk Guarantee",
      badgeColor: "bg-orange-50 text-orange-700 border-orange-200",
      icon: Sparkles,
      iconBg: "bg-orange-50 text-orange-600",
      title: "Free Sample Prototype First",
      subtitle: "No guesswork or upfront financial commitment. Experience your product visually before you invest.",
      highlights: [
        "No guesswork or upfront risk. We build a functional visual concept for your business first before you decide to move forward.",
        "Tailored UI/UX layout crafted around your specific brand identity, products, and target market.",
        "48-to-72 hour rapid turnaround for initial interactive walkthrough.",
        "Iterate on real designs before writing any contract or committing a single rupee."
      ],
      tagline: "Test our capability before signing any contract."
    },
    {
      id: "it-ecosystem",
      badge: "Full-Stack Scale",
      badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
      icon: Cpu,
      iconBg: "bg-emerald-50 text-emerald-600",
      title: "Complete IT & Growth Ecosystem",
      subtitle: "Full digital backbone—from custom billing and ERP engines to localized search optimization.",
      highlights: [
        "Tailored ERP & Billing software custom-fitted to your offline and online inventory workflows.",
        "WordPress, Webflow & custom PHP CMS development engineered for high Google search visibility.",
        "Automated CRM pipelines, WhatsApp transactional updates, and lead capture systems.",
        "High-performance digital brand assets, automated PDF invoices, and analytics dashboards."
      ],
      tagline: "End-to-end automation for modern business operations."
    }
  ];

  return (
    <section id="services" className="py-20 md:py-28 bg-slate-50 border-t border-b border-slate-200/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white border border-slate-200 text-slate-700 text-xs font-bold uppercase tracking-wider mb-3">
              <span className="w-2 h-2 rounded-full bg-orange-500"></span>
              Our Core Services
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight leading-tight">
              Enterprise-Grade Digital Solutions With Zero Guesswork.
            </h2>
            <p className="mt-3 text-base sm:text-lg text-slate-600">
              We design, build, deploy, and scale custom software ecosystems that eliminate operational friction and accelerate revenue.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 bg-white p-3 rounded-xl border border-slate-200 shrink-0">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Guaranteed 100% Free Initial Working Prototype</span>
          </div>
        </div>

        {/* 3 Core Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                className="bg-white rounded-2xl p-7 sm:p-8 border border-slate-200 shadow-subtle hover:shadow-card-hover hover:border-slate-300 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Top Bar: Icon + Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <div className={`w-12 h-12 rounded-xl ${service.iconBg} flex items-center justify-center transition-transform group-hover:scale-105`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className={`px-2.5 py-1 text-xs font-semibold rounded-full border ${service.badgeColor}`}>
                      {service.badge}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-orange-600 transition-colors leading-snug">
                    {service.title}
                  </h3>

                  {/* Subtitle */}
                  <p className="text-sm text-slate-600 leading-relaxed mb-6 font-normal">
                    {service.subtitle}
                  </p>

                  {/* Highlights checklist */}
                  <div className="space-y-3 mb-8 pt-4 border-t border-slate-100">
                    {service.highlights.map((point, pIdx) => (
                      <div key={pIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Footer Action */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between mt-auto">
                  <span className="text-xs text-slate-500 font-medium italic">
                    {service.tagline}
                  </span>
                  <button
                    onClick={() => scrollToContact(service.title)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-600 hover:text-orange-700 bg-orange-50 hover:bg-orange-100 px-3 py-1.5 rounded-lg transition-colors"
                  >
                    <span>Request Demo</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* PLACE 3 VIDEO: Featured Capability Live Engine Showcase Banner */}
        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 sm:p-8 text-white flex flex-col lg:flex-row items-center justify-between gap-8 shadow-xl">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-mono text-orange-400 mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Full-Stack Development &amp; 3D Deployment</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
              Need a Custom 3D Visualizer, Video-Scroll Page or Hybrid ERP?
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-4">
              Speak directly with founders Krishna Gopal &amp; Sunny Jadaun. We turn complex requirements into blazing-fast digital systems.
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300 font-mono">
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-400"></span> 99.9% Uptime</span>
              <span>&bull;</span>
              <span>Three.js WebGL</span>
              <span>&bull;</span>
              <span>Direct WhatsApp Sync</span>
            </div>
          </div>

          {/* Place 3 Video Preview Container */}
          <div className="relative w-full lg:w-80 h-48 rounded-xl overflow-hidden bg-slate-950 border border-slate-700 shrink-0 shadow-lg group">
            <video
              src={servicesVideo}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 opacity-85"
            >
              <source src="/assets/hero-video.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono">

              <a
                href="https://wa.me/919045452420?text=Hi%20Codovix%2C%20I%20want%20to%20discuss%20a%20custom%20software%20project"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-2.5 py-1 rounded flex items-center gap-1"
              >
                <MessageSquare className="w-3 h-3" />
                <span>Chat</span>
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
