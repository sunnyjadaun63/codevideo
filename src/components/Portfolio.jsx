import React, { useState, useMemo } from 'react';
import { 
  ExternalLink, 
  Globe, 
  Sparkles, 
  Layers, 
  ArrowUpRight, 
  Search, 
  CheckCircle, 
  Shield, 
  Eye,
  Building2,
  Cpu,
  ShoppingBag,
  GraduationCap,
  Calendar,
  Compass
} from 'lucide-react';
import { PORTFOLIO_PROJECTS, CATEGORIES } from '../data/portfolioData';

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = useMemo(() => {
    return PORTFOLIO_PROJECTS.filter((project) => {
      const matchesCategory = activeCategory === 'All' || project.category === activeCategory;
      const matchesSearch = searchQuery === '' || 
        project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.subCategory.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  // Clean display domain from full URL
  const getCleanDomain = (url) => {
    try {
      return url.replace('https://', '').replace('http://', '').replace(/\/$/, '');
    } catch {
      return url;
    }
  };

  return (
    <section id="portfolio" className="py-20 md:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-orange-50 border border-orange-200 text-orange-800 text-xs font-bold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5 text-orange-600" />
              Live Work Portfolio
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight leading-tight">
              Real Deployments. Real High-Impact Clients.
            </h2>
            <p className="mt-3 text-base sm:text-lg text-slate-600">
              Browse our verified live client production deployments spanning D2C e-commerce, enterprise SaaS, B2B wholesale portals, and global IT platforms.
            </p>
          </div>

          {/* Quick Counter Badge */}
          <div className="flex items-center gap-3 bg-slate-50 px-4 py-3 rounded-xl border border-slate-200 shrink-0">
            <div className="w-10 h-10 rounded-lg bg-orange-600 text-white font-bold flex items-center justify-center text-lg font-mono">
              11
            </div>
            <div>
              <div className="text-xs font-bold text-slate-900">Verified Client Portals</div>
              <div className="text-[11px] text-slate-500">100% Live &amp; Active URLs</div>
            </div>
          </div>
        </div>

        {/* Filters & Search Control Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-10 pb-6 border-b border-slate-200">
          
          {/* Category Filter Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 lg:pb-0 scrollbar-none">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
                    isActive
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Search bar */}
          <div className="relative w-full lg:w-72 shrink-0">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search projects by name, tag..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3.5 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white text-slate-900 placeholder:text-slate-400"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Portfolio Grid */}
        {filteredProjects.length === 0 ? (
          <div className="text-center py-16 bg-slate-50 rounded-2xl border border-slate-200">
            <Layers className="w-10 h-10 text-slate-400 mx-auto mb-3" />
            <h3 className="text-base font-bold text-slate-700">No projects found matching your filter</h3>
            <p className="text-xs text-slate-500 mt-1">Try resetting the category filter or searching for another keyword.</p>
            <button
              onClick={() => { setActiveCategory('All'); setSearchQuery(''); }}
              className="mt-4 px-4 py-2 text-xs font-semibold bg-orange-600 text-white rounded-lg hover:bg-orange-500"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="bg-white rounded-2xl border border-slate-200/90 shadow-subtle hover:shadow-card-hover hover:border-slate-300 transition-all duration-300 flex flex-col justify-between overflow-hidden group"
              >
                {/* Visual Browser Header Mockup */}
                <div className="bg-slate-900 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/90" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500/90" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/90" />
                  </div>
                  
                  {/* Clean URL bar */}
                  <div className="bg-slate-800/80 px-2.5 py-0.5 rounded text-[11px] font-mono text-slate-300 flex items-center gap-1 max-w-[200px] truncate">
                    <Globe className="w-3 h-3 text-emerald-400 shrink-0" />
                    <span className="truncate">{getCleanDomain(project.url)}</span>
                  </div>

                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" title="System Live" />
                </div>

                {/* Card Body */}
                <div className="p-6 flex flex-col flex-grow">
                  {/* Category & Subcategory */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className={`px-2.5 py-0.5 text-[11px] font-semibold rounded-full border ${project.badgeColor}`}>
                      {project.subCategory}
                    </span>
                    <span className="text-[11px] text-slate-500 font-medium font-mono">
                      {project.category}
                    </span>
                  </div>

                  {/* Project Name */}
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-orange-600 transition-colors mb-2 flex items-center justify-between">
                    <span>{project.name}</span>
                  </h3>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4 flex-grow">
                    {project.description}
                  </p>

                  {/* Metrics highlight badge */}
                  <div className="mb-4 p-2.5 rounded-lg bg-slate-50 border border-slate-100 flex items-center gap-2 text-xs text-slate-700 font-medium">
                    <CheckCircle className="w-3.5 h-3.5 text-orange-600 shrink-0" />
                    <span className="truncate">{project.metrics}</span>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2 py-0.5 text-[10px] font-medium bg-slate-100 text-slate-600 rounded-md border border-slate-200/60"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Live URL Link Button */}
                  <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[11px] text-slate-500 flex items-center gap-1 font-mono">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                      Active Live Deployment
                    </span>
                    
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold text-slate-900 hover:text-white bg-slate-100 hover:bg-orange-600 active:bg-orange-700 rounded-lg transition-all shadow-sm group/btn"
                    >
                      <span>Visit Live Website</span>
                      <ArrowUpRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Prototype Assurance Callout */}
        <div className="mt-16 p-8 rounded-2xl bg-gradient-to-r from-orange-500/10 via-amber-500/5 to-transparent border border-orange-200 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h4 className="text-lg font-bold text-slate-900">Want your business featured in our client deployments?</h4>
            <p className="text-sm text-slate-600 mt-1">Let us craft a free visual prototype tailored specifically for your brand within 48 hours.</p>
          </div>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              const el = document.querySelector('#contact');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-6 py-3 text-sm font-bold text-white bg-orange-600 hover:bg-orange-500 rounded-xl shadow-brand transition-all shrink-0 flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            <span>Request Your Free Sample Prototype</span>
          </a>
        </div>

      </div>
    </section>
  );
}
