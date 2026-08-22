import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import AboutFounders from './components/AboutFounders';
import ContactDemo from './components/ContactDemo';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-orange-100 selection:text-orange-900 font-sans antialiased">
      {/* Sticky Navigation Header */}
      <Navbar />

      {/* Main Content Area */}
      <main>
        {/* Hero Section */}
        <Hero />

        {/* Core Services Section */}
        <Services />

        {/* Live Client Portfolio Showcase */}
        <Portfolio />

        {/* Founders & Why Codovix */}
        <AboutFounders />

        {/* Free Sample Demo & Contact Section */}
        <ContactDemo />
      </main>

      {/* Enterprise Dark Footer */}
      <Footer />

      {/* Floating Action Button */}
      <WhatsAppFloat />
    </div>
  );
}
