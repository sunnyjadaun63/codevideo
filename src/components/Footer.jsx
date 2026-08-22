import React from 'react';
import { ArrowUp, Heart, Sparkles, MessageSquare, Mail, Phone, ExternalLink } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-900 pt-16 pb-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-850">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center font-mono font-bold text-white border border-slate-800">
                <span className="text-slate-400 text-xs">&lt;</span>
                <span className="text-orange-500 text-xs font-black">x</span>
                <span className="text-slate-400 text-xs">&gt;</span>
              </div>
              <div className="flex items-center font-bold tracking-tight text-xl text-white font-sans">
                <span>codovi</span>
                <span className="text-orange-500 font-black ml-0.5">[x]</span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
              Enterprise software engineering and digital growth agency founded by Krishna Gopal and Sunny Jadaun. We craft high-converting websites, mobile apps, ERPs, and automated workflows.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs text-slate-300">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>Accepting New Projects for 2026/2027</span>
            </div>
          </div>

          {/* Quick Nav Links */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <a href="#services" className="hover:text-orange-400 transition-colors">Core Services</a>
              </li>
              <li>
                <a href="#portfolio" className="hover:text-orange-400 transition-colors flex items-center gap-1.5">
                  <span>Live Work</span>
                  <span className="px-1.5 py-0.2 bg-orange-950 text-orange-400 rounded text-[10px] border border-orange-800">11</span>
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-orange-400 transition-colors">Founders &amp; Why Us</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-orange-400 transition-colors">Request Free Prototype</a>
              </li>
            </ul>
          </div>

          {/* Core Services Links */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
              Capabilities
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <a href="#services" className="hover:text-orange-400 transition-colors">Custom Web &amp; Mobile Apps</a>
              </li>
              <li>
                <a href="#services" className="hover:text-orange-400 transition-colors">WhatsApp Product Catalogs</a>
              </li>
              <li>
                <a href="#services" className="hover:text-orange-400 transition-colors">Custom ERP &amp; Billing Systems</a>
              </li>
              <li>
                <a href="#services" className="hover:text-orange-400 transition-colors">Local SEO &amp; Lead Engines</a>
              </li>
              <li>
                <a href="#services" className="hover:text-orange-400 transition-colors">Free Sample Prototype First</a>
              </li>
            </ul>
          </div>

          {/* Direct Founders Contact */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
              Direct Channels
            </h4>
            <ul className="space-y-3 text-xs sm:text-sm">
              <li>
                <a
                  href="https://wa.me/919045452420?text=Hi%20Codovix%2C%20I%20want%20to%20request%20a%20free%20demo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>WhatsApp: +91 9045452420</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+919045452420"
                  className="flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-slate-400" />
                  <span>Call: +91 9045452420</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:gopalsaraswat9675@gmail.com"
                  className="flex items-center gap-2 hover:text-white transition-colors truncate"
                  title="gopalsaraswat9675@gmail.com"
                >
                  <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span className="truncate">Krishna Gopal</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:sunnyjadaun63@gmail.com"
                  className="flex items-center gap-2 hover:text-white transition-colors truncate"
                  title="sunnyjadaun63@gmail.com"
                >
                  <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span className="truncate">Sunny Jadaun</span>
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Credits & Scroll Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            &copy; {currentYear} <strong>Codovix</strong>. All rights reserved. Crafted for high performance.
          </div>

          <div className="flex items-center gap-6">
            <span>Led by <strong>Krishna Gopal</strong> &amp; <strong>Sunny Jadaun</strong></span>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 text-slate-400 hover:text-white bg-slate-900 hover:bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-800 transition-colors"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
