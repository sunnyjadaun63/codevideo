import React, { useState, useEffect } from 'react';
import { MessageSquare, X, Sparkles } from 'lucide-react';

export default function WhatsAppFloat() {
  const [isVisible, setIsVisible] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);

    // Initial tooltip display after 4 seconds
    const timer = setTimeout(() => {
      setShowTooltip(true);
    }, 4000);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timer);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end animate-in fade-in slide-in-from-bottom-5 duration-300">
      
      {/* Tooltip speech bubble */}
      {showTooltip && (
        <div className="mb-3 p-3 bg-white rounded-2xl shadow-xl border border-slate-200 text-xs text-slate-800 max-w-xs relative animate-in fade-in zoom-in duration-200">
          <button 
            onClick={() => setShowTooltip(false)}
            className="absolute top-1.5 right-1.5 p-1 text-slate-400 hover:text-slate-600 rounded-full"
            aria-label="Close message"
          >
            <X className="w-3 h-3" />
          </button>
          <div className="flex items-center gap-1.5 font-bold text-orange-600 mb-1">
            <Sparkles className="w-3 h-3" />
            <span>Need a Quick Prototype?</span>
          </div>
          <p className="text-[11px] text-slate-600 leading-snug">
            Message Krishna Gopal &amp; Sunny Jadaun directly on WhatsApp for an instant response.
          </p>
        </div>
      )}

      {/* Floating Action Button */}
      <a
        href="https://wa.me/919045452420?text=Hi%20Codovix%2C%20I%20want%20to%20request%20a%20free%20demo"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white shadow-xl hover:shadow-2xl flex items-center justify-center transition-all hover:scale-105 active:scale-95 group relative border-2 border-white"
      >
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-orange-500 rounded-full border-2 border-white animate-pulse" />
        <MessageSquare className="w-7 h-7 group-hover:scale-110 transition-transform" />
      </a>
    </div>
  );
}
