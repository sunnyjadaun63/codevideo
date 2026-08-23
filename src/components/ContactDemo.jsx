import React, { useState } from 'react';
import {
  MessageSquare,
  Mail,
  Phone,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Copy,
  Check,
  Send,
  Clock,
  ShieldCheck,
  HelpCircle,
  Building,
  User,
  PhoneCall,
  FileText
} from 'lucide-react';
// PLACE 5 VIDEO: Zero-Risk Free Prototype Assistant Bot
import contactVideo from '../assets/hero-6.mp4';

export default function ContactDemo() {
  const [formData, setFormData] = useState({
    name: '',
    businessName: '',
    phone: '',
    projectType: 'Custom Website / Mobile App',
    requirements: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const copyToClipboard = (text, identifier) => {
    navigator.clipboard.writeText(text);
    setCopiedEmail(identifier);
    setTimeout(() => {
      setCopiedEmail(null);
    }, 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Construct pre-filled WhatsApp text
    const message = `Hi Codovix,%0A%0A*Name:* ${encodeURIComponent(formData.name)}%0A*Business Name:* ${encodeURIComponent(formData.businessName || 'N/A')}%0A*Phone/WhatsApp:* ${encodeURIComponent(formData.phone)}%0A*Project Type:* ${encodeURIComponent(formData.projectType)}%0A*Requirements:* ${encodeURIComponent(formData.requirements || 'Free Sample Demo Request')}`;

    const waUrl = `https://wa.me/919045452420?text=${message}`;

    // Open in new tab for direct conversion
    window.open(waUrl, '_blank', 'noopener,noreferrer');

    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* High-Converting Zero-Cost Banner with PLACE 5 VIDEO */}
        <div className="rounded-3xl bg-slate-900 text-white p-8 sm:p-12 mb-16 relative overflow-hidden border border-slate-800 shadow-2xl">
          {/* Subtle glow circle */}
          <div className="absolute -right-20 -top-20 w-80 h-80 bg-orange-600/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-orange-500/15 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">

            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/20 text-orange-300 border border-orange-500/30 text-xs font-bold uppercase tracking-wider mb-4">
                <Sparkles className="w-3.5 h-3.5 text-orange-400" />
                100% Risk-Free Guarantee
              </div>

              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight mb-4">
                "Test Us First: Get a tailored prototype for your business at zero cost."
              </h2>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-6">
                Don't commit blindly. Give us your requirements or vision, and our engineering team will build a functional, interactive UI prototype for your business first before you decide to hire us.
              </p>

              <div className="flex flex-wrap items-center gap-6 text-xs sm:text-sm text-slate-300 font-medium">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Zero Financial Commitment</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>48-Hour Rapid Delivery</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Direct Founder Consultation</span>
                </div>
              </div>
            </div>

            {/* Place 5 Video Box: Prototype Assistant Frame */}
            <div className="lg:col-span-4 relative rounded-2xl overflow-hidden bg-slate-950 border border-slate-700 shadow-2xl h-56 sm:h-64 flex items-center justify-center group">
              <video
                src={contactVideo}
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 opacity-90"
              >
                <source src="/assets/hero-video.mp4" type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs font-mono">
                {/* <span className="bg-slate-900/90 text-orange-300 px-2 py-0.5 rounded border border-orange-500/30">&lt;Place-5-Video&gt;</span> */}
                <span className="text-emerald-400 flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span> Rapid Prototype</span>
              </div>
            </div>

          </div>
        </div>

        {/* Contact Form & Direct Action Channels */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

          {/* Left Column: Direct Contact Info & Fast Action Cards */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-slate-950 mb-2">
                Get In Touch Directly
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Reach out right now for urgent project discussions, custom quoting, or technical architecture reviews.
              </p>
            </div>

            {/* Direct WhatsApp Callout Button */}
            <a
              href="https://wa.me/919045452420?text=Hi%20Codovix%2C%20I%20want%20to%20request%20a%20free%20demo"
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white shadow-lg transition-all flex items-center justify-between group"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                  <MessageSquare className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-emerald-100 uppercase tracking-wide">Instant Response</div>
                  <div className="text-base font-bold">Chat on WhatsApp Direct</div>
                  <div className="text-xs text-emerald-100 font-mono">+91 9045452420</div>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>

            {/* Direct Phone Call Card */}
            <a
              href="tel:+919045452420"
              className="p-5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white transition-all flex items-center justify-between group border border-slate-800"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center">
                  <PhoneCall className="w-6 h-6 text-orange-400" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Direct Line</div>
                  <div className="text-base font-bold">Call Founders Directly</div>
                  <div className="text-xs text-orange-400 font-mono">+91 9045452420</div>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>

            {/* Dual Email Cards with Copy Buttons */}
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                  <Mail className="w-4 h-4 text-orange-600" />
                  Official Founders Mailbox
                </span>
                <span className="text-[11px] text-slate-500 font-mono">100% In-House</span>
              </div>

              {/* Email 1: Krishna Gopal */}
              <div className="p-3.5 rounded-xl bg-white border border-slate-200 flex items-center justify-between gap-2">
                <div className="truncate">
                  <div className="text-[11px] text-slate-500 font-medium">Krishna Gopal</div>
                  <div className="text-xs font-mono font-bold text-slate-900 truncate">
                    gopalsaraswat9675@gmail.com
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    onClick={() => copyToClipboard('gopalsaraswat9675@gmail.com', 'm1')}
                    className="p-2 text-slate-500 hover:text-slate-900 bg-slate-50 hover:bg-slate-100 rounded-lg transition-colors"
                    title="Copy email"
                  >
                    {copiedEmail === 'm1' ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                  </button>
                  <a
                    href="mailto:gopalsaraswat9675@gmail.com"
                    className="p-2 text-orange-600 hover:text-orange-700 bg-orange-50 hover:bg-orange-100 rounded-lg transition-colors"
                    title="Send email"
                  >
                    <Send className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Email 2: Sunny Jadaun */}
              <div className="p-3.5 rounded-xl bg-white border border-slate-200 flex items-center justify-between gap-2">
                <div className="truncate">
                  <div className="text-[11px] text-slate-500 font-medium">Sunny Jadaun</div>
                  <div className="text-xs font-mono font-bold text-slate-900 truncate">
                    sunnyjadaun63@gmail.com
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    onClick={() => copyToClipboard('sunnyjadaun63@gmail.com', 'm2')}
                    className="p-2 text-slate-500 hover:text-slate-900 bg-slate-50 hover:bg-slate-100 rounded-lg transition-colors"
                    title="Copy email"
                  >
                    {copiedEmail === 'm2' ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                  </button>
                  <a
                    href="mailto:sunnyjadaun63@gmail.com"
                    className="p-2 text-orange-600 hover:text-orange-700 bg-orange-50 hover:bg-orange-100 rounded-lg transition-colors"
                    title="Send email"
                  >
                    <Send className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Quick Guarantee */}
            <div className="flex items-center gap-3 p-4 rounded-xl bg-orange-50/60 border border-orange-100 text-xs text-orange-950 font-medium">
              <Clock className="w-4 h-4 text-orange-600 shrink-0" />
              <span>We reply to all inquiries within <strong>15 minutes</strong> during active business hours.</span>
            </div>
          </div>

          {/* Right Column: Interactive Demo & Contact Request Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-7 sm:p-9 border border-slate-200 shadow-card">

              <div className="mb-6 pb-4 border-b border-slate-100">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-600 mb-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  Fast Track Inquiry Form
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                  Request Your Custom Sample Prototype
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Fill out this quick form. It connects directly with our founders' WhatsApp pipeline for immediate action.
                </p>
              </div>

              {submitted ? (
                <div className="p-8 text-center bg-emerald-50 rounded-2xl border border-emerald-200 animate-in fade-in duration-300">
                  <div className="w-14 h-14 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto mb-4">
                    <Check className="w-8 h-8" />
                  </div>
                  <h4 className="text-xl font-bold text-emerald-950 mb-2">
                    Request Initiated Successfully!
                  </h4>
                  <p className="text-sm text-emerald-800 max-w-md mx-auto mb-6">
                    We've generated your custom WhatsApp payload. If WhatsApp didn't open automatically, you can click below to message Krishna Gopal &amp; Sunny Jadaun directly.
                  </p>
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                    <a
                      href={`https://wa.me/919045452420?text=Hi%20Codovix%2C%20I%20am%20${encodeURIComponent(formData.name)}%20and%20I%20would%20like%20to%20request%20a%20free%20sample%20prototype%20for%20${encodeURIComponent(formData.businessName || 'my business')}.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm rounded-xl shadow-md transition-all flex items-center gap-2"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Open WhatsApp Chat</span>
                    </a>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="px-4 py-3 text-xs font-semibold text-slate-600 hover:text-slate-900 bg-white border border-slate-200 rounded-xl"
                    >
                      Submit Another Request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Your Full Name <span className="text-orange-600">*</span>
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          required
                          name="name"
                          placeholder="e.g. Rahul Sharma"
                          value={formData.name}
                          onChange={handleInputChange}
                          className="w-full pl-9 pr-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white text-slate-900 placeholder:text-slate-400"
                        />
                      </div>
                    </div>

                    {/* Business Name */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Business / Company Name
                      </label>
                      <div className="relative">
                        <Building className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          name="businessName"
                          placeholder="e.g. Apex Retailers Pvt Ltd"
                          value={formData.businessName}
                          onChange={handleInputChange}
                          className="w-full pl-9 pr-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white text-slate-900 placeholder:text-slate-400"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Phone/WhatsApp */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        WhatsApp / Phone Number <span className="text-orange-600">*</span>
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="tel"
                          required
                          name="phone"
                          placeholder="+91 98765 43210"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className="w-full pl-9 pr-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white text-slate-900 placeholder:text-slate-400"
                        />
                      </div>
                    </div>

                    {/* Project Type */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Project Scope / Category
                      </label>
                      <select
                        name="projectType"
                        value={formData.projectType}
                        onChange={handleInputChange}
                        className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white text-slate-900"
                      >
                        <option value="Custom Website / Mobile App">Custom Website / Mobile App (iOS &amp; Android)</option>
                        <option value="3D Web & Three.js Experience">3D Web &amp; Three.js Interactive Experience</option>
                        <option value="Video-Scrollable Website">Video-Scrollable Cinematic Website</option>
                        <option value="WordPress / Webflow / Custom PHP">WordPress / Webflow / Custom PHP Dev</option>
                        <option value="Figma UI/UX & Graphic Design">Figma UI/UX Design &amp; Brand Graphics</option>
                        <option value="E-Commerce & WhatsApp Catalog">E-Commerce &amp; WhatsApp Catalog</option>
                        <option value="ERP & Custom Billing Software">ERP &amp; Custom Billing / Cloud Deploy</option>
                        <option value="Complete Free Prototype">Free Initial Sample Prototype Consultation</option>
                      </select>
                    </div>
                  </div>

                  {/* Requirements / Vision */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Tell Us About Your Requirements or Vision
                    </label>
                    <div className="relative">
                      <textarea
                        rows={4}
                        name="requirements"
                        placeholder="Briefly describe what you're looking to build, reference websites, or current technical challenges..."
                        value={formData.requirements}
                        onChange={handleInputChange}
                        className="w-full p-3.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white text-slate-900 placeholder:text-slate-400 resize-none"
                      />
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full py-4 px-6 text-base font-bold text-white bg-orange-600 hover:bg-orange-500 active:bg-orange-700 rounded-xl shadow-brand hover:shadow-lg transition-all flex items-center justify-center gap-2.5 group cursor-pointer"
                  >
                    <Sparkles className="w-5 h-5 text-orange-200 group-hover:rotate-12 transition-transform" />
                    <span>Submit &amp; Claim Free Sample Prototype</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>

                  <div className="text-center pt-2">
                    <p className="text-[11px] text-slate-400">
                      🔒 Your information is 100% confidential. No spam, ever.
                    </p>
                  </div>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
