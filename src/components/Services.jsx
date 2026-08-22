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
  ShoppingBag
} from 'lucide-react';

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
      title: "Custom Websites & Mobile Apps (iOS / Android)",
      subtitle: "Lightning-fast, mobile-first architectures designed to capture leads and drive transactions.",
      highlights: [
        "Fast, mobile-first, high-converting architectures built with modern React, Next.js & React Native.",
        "E-commerce & Interactive product catalogs engineered for seamless browsing on any screen.",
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
        "Local SEO optimization & Google Business profile dominance to capture nearby intent.",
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
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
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

        {/* Bottom Micro Banner */}
        <div className="mt-12 p-6 rounded-2xl bg-slate-900 text-white flex flex-col sm:flex-row items-center justify-between gap-4 border border-slate-800">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="w-10 h-10 rounded-xl bg-orange-600 flex items-center justify-center shrink-0">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <div>
              <h4 className="text-sm sm:text-base font-bold text-white">Need a customized architecture or hybrid ERP system?</h4>
              <p className="text-xs sm:text-sm text-slate-400">Speak directly with founders Krishna Gopal &amp; Sunny Jadaun — no tech jargon, just actionable solutions.</p>
            </div>
          </div>
          <a
            href="https://wa.me/919045452420?text=Hi%20Codovix%2C%20I%20want%20to%20discuss%20a%20custom%20software%20project"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 text-xs sm:text-sm font-bold text-slate-900 bg-white hover:bg-slate-100 rounded-xl transition-all shrink-0 flex items-center gap-2 shadow-sm"
          >
            <MessageSquare className="w-4 h-4 text-emerald-600" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>

      </div>
    </section>
  );
}
