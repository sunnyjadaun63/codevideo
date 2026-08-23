import React, { useRef, useState, useEffect, useCallback } from 'react';
import { Sparkles, ArrowRight, ChevronDown } from 'lucide-react';

const TOTAL_FRAMES = 240;

export default function HeroVideo() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const [displayProgress, setDisplayProgress] = useState(0);
  
  // Smooth LERP (Linear Interpolation) physics refs
  const targetProgress = useRef(0);
  const currentProgress = useRef(0);
  const imagesRef = useRef([]);
  const lastRenderedIndex = useRef(-1);
  const isRunningRef = useRef(false);

  // Generate frame image paths (ezgif-frame-001.jpg to ezgif-frame-240.jpg)
  const getFrameUrl = (index) => {
    const padIndex = String(index + 1).padStart(3, '0');
    return `/hero-2-frames/ezgif-frame-${padIndex}.jpg`;
  };

  // Draw a frame with object-fit: cover preservation on Canvas
  const drawFrame = useCallback((index) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const img = imagesRef.current[index];

    if (!img || !img.complete || img.naturalWidth === 0) return;

    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;
    const imgWidth = img.naturalWidth;
    const imgHeight = img.naturalHeight;

    // Calculate object-fit: cover dimensions
    const imgRatio = imgWidth / imgHeight;
    const canvasRatio = canvasWidth / canvasHeight;

    let renderWidth, renderHeight, offsetX, offsetY;

    if (canvasRatio > imgRatio) {
      renderWidth = canvasWidth;
      renderHeight = canvasWidth / imgRatio;
      offsetX = 0;
      offsetY = (canvasHeight - renderHeight) / 2;
    } else {
      renderWidth = canvasHeight * imgRatio;
      renderHeight = canvasHeight;
      offsetX = (canvasWidth - renderWidth) / 2;
      offsetY = 0;
    }

    ctx.clearRect(0, 0, canvasWidth, canvasHeight);
    ctx.drawImage(img, offsetX, offsetY, renderWidth, renderHeight);
    lastRenderedIndex.current = index;
  }, []);

  // Preload all 240 frames into memory
  useEffect(() => {
    const images = [];

    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = getFrameUrl(i);
      if (i === 0) {
        img.onload = () => drawFrame(0);
      }
      images.push(img);
    }

    imagesRef.current = images;
  }, [drawFrame]);

  // Handle Canvas Resize and High DPI
  useEffect(() => {
    const resizeCanvas = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = window.innerWidth;
      const height = window.innerHeight;

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      if (lastRenderedIndex.current >= 0) {
        drawFrame(lastRenderedIndex.current);
      } else {
        drawFrame(0);
      }
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    return () => window.removeEventListener('resize', resizeCanvas);
  }, [drawFrame]);

  // Silky Smooth Physics-Based Animation Loop (Apple / Tesla Lerp Damping)
  useEffect(() => {
    let animationFrameId;

    const renderLoop = () => {
      // Linear Interpolation (Lerp) for smooth cinematic glide
      const diff = targetProgress.current - currentProgress.current;
      
      // Interpolate with ease damping factor (0.08 for liquid smooth inertia)
      currentProgress.current += diff * 0.08;

      const progress = currentProgress.current;
      const frameIndex = Math.min(
        TOTAL_FRAMES - 1,
        Math.max(0, Math.floor(progress * (TOTAL_FRAMES - 1)))
      );

      if (frameIndex !== lastRenderedIndex.current) {
        drawFrame(frameIndex);
      }

      // Update UI state with dampened progress
      setDisplayProgress(progress);

      // Keep running continuous 60fps loop
      animationFrameId = requestAnimationFrame(renderLoop);
    };

    const handleScroll = () => {
      if (!containerRef.current) return;

      const container = containerRef.current;
      const rect = container.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const totalScrollableDistance = rect.height - windowHeight;

      if (totalScrollableDistance <= 0) return;

      const currentScroll = -rect.top;
      const rawProgress = Math.max(0, Math.min(1, currentScroll / totalScrollableDistance));
      
      // Update target progress for the LERP physics loop
      targetProgress.current = rawProgress;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    
    // Start continuous rendering loop
    animationFrameId = requestAnimationFrame(renderLoop);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [drawFrame]);

  const scrollTo = (id) => {
    const el = document.querySelector(id);
    if (el) {
      const offsetTop = el.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    }
  };

  return (
    <div ref={containerRef} className="relative h-[280vh] bg-slate-950">
      
      {/* Sticky Fullscreen Viewport - Liquid Smooth Canvas Scrubbing */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between pt-24 pb-8 select-none">
        
        {/* Canvas Visual Layer */}
        <div className="absolute inset-0 w-full h-full overflow-hidden bg-slate-950">
          <canvas
            ref={canvasRef}
            className="w-full h-full object-cover object-center transform-gpu"
          />

          {/* Minimal Vignettes for Text Contrast */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-slate-950/40 pointer-events-none" />
        </div>

        {/* Top Floating Telemetry Pills */}
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex items-center justify-between">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-950/60 backdrop-blur-md border border-white/10 text-orange-400 text-xs font-semibold shadow-lg">
            <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></span>
            <span>✦ 4+ Years Digital Craftsmanship</span>
          </div>

          <div className="flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-950/60 backdrop-blur-md border border-white/10 text-emerald-400 text-xs font-mono shadow-lg">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            <span>Liquid Smooth Engine Active</span>
          </div>
        </div>

        {/* Dynamic Pure Floating Typography */}
        <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center my-auto transition-all duration-300 pointer-events-none">
          
          {/* Phase 1 (Scroll 0% - 35%): Punchy Intro Tagline */}
          {displayProgress < 0.35 && (
            <div className="animate-in fade-in zoom-in-95 duration-300 flex flex-col items-center">
              <span className="text-xs sm:text-sm font-mono uppercase tracking-[0.25em] text-orange-400 font-bold mb-3 drop-shadow">
                Enterprise Software &bull; 3D Web &bull; AI
              </span>
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)] leading-tight">
                CODE &bull; CREATE &bull; BUILD
              </h1>
              <p className="text-sm sm:text-lg text-slate-200 font-medium max-w-xl mx-auto mt-3 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
                Building high-impact digital experiences for growing businesses.
              </p>
            </div>
          )}

          {/* Phase 2 (Scroll 35% - 70%): 3-Word Core Philosophy */}
          {displayProgress >= 0.35 && displayProgress < 0.70 && (
            <div className="animate-in fade-in zoom-in-95 duration-300 flex flex-col items-center">
              <span className="text-xs sm:text-sm font-mono uppercase tracking-[0.25em] text-orange-400 font-bold mb-3 drop-shadow">
                Our Engineering Philosophy
              </span>
              <h2 className="text-4xl sm:text-6xl lg:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-orange-400 to-amber-300 tracking-tight drop-shadow-[0_4px_20px_rgba(0,0,0,0.95)] leading-tight">
                RESEARCH. INNOVATE. SCALE.
              </h2>
              <p className="text-sm sm:text-lg text-slate-200 font-medium max-w-xl mx-auto mt-3 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
                Zero tech friction. 100% production-ready performance.
              </p>
            </div>
          )}

          {/* Phase 3 (Scroll 70% - 100%): Callout To Action */}
          {displayProgress >= 0.70 && (
            <div className="animate-in fade-in zoom-in-95 duration-300 flex flex-col items-center pointer-events-auto">
              <span className="text-xs sm:text-sm font-mono uppercase tracking-[0.25em] text-emerald-400 font-bold mb-3 drop-shadow">
                Zero Upfront Risk
              </span>
              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)] leading-tight">
                TEST US FIRST.
              </h2>
              <p className="text-sm sm:text-base text-slate-200 font-medium max-w-lg mx-auto mt-2 mb-5 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
                Get a functional, tailored sample prototype for your business at zero cost.
              </p>
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); scrollTo('#contact'); }}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-orange-600 hover:bg-orange-500 text-white font-bold text-sm shadow-brand hover:scale-105 transition-all"
              >
                <Sparkles className="w-4 h-4 text-orange-200" />
                <span>Claim Free Prototype</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          )}

        </div>

        {/* Bottom Floating Minimal Controls & Progress Indicator */}
        <div className="relative z-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex items-center justify-between">
          <div className="flex items-center gap-2 text-slate-300 text-xs font-mono">
            <ChevronDown className="w-4 h-4 text-orange-400 animate-bounce" />
            <span>Scroll smoothly to glide frames ({Math.round(displayProgress * (TOTAL_FRAMES - 1))} / {TOTAL_FRAMES})</span>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); scrollTo('#contact'); }}
              className="px-4 py-2 rounded-full bg-orange-600 hover:bg-orange-500 text-white font-semibold text-xs shadow-brand transition-all flex items-center gap-1.5"
            >
              <span>Free Demo</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
            <a
              href="#overview"
              onClick={(e) => { e.preventDefault(); scrollTo('#overview'); }}
              className="px-4 py-2 rounded-full bg-slate-900/60 hover:bg-slate-900 text-slate-200 border border-white/10 text-xs font-semibold transition-all"
            >
              <span>Explore &darr;</span>
            </a>
          </div>
        </div>

      </div>

    </div>
  );
}
