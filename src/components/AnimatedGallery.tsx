import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { GALLERY_SLIDES } from '../data/restaurantData';
import { CroppedPhoto } from './CroppedPhoto';
import { ScrollReveal } from './ScrollReveal';

export function AnimatedGallery() {
  const [isPaused, setIsPaused] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const targetNudgeRef = useRef(0);

  // Duplicate slides seamlessly for infinite horizontal scrolling
  const duplicatedSlides = [...GALLERY_SLIDES, ...GALLERY_SLIDES];

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const track = trackRef.current;
      if (track) {
        const halfWidth = track.scrollWidth / 2;

        if (!isPaused) {
          offsetRef.current += 38 * dt;
        }

        if (Math.abs(targetNudgeRef.current) > 0.5) {
          const delta = targetNudgeRef.current * Math.min(1, dt * 8);
          offsetRef.current += delta;
          targetNudgeRef.current -= delta;
        } else {
          targetNudgeRef.current = 0;
        }

        if (halfWidth > 0) {
          while (offsetRef.current >= halfWidth) {
            offsetRef.current -= halfWidth;
          }
          while (offsetRef.current < 0) {
            offsetRef.current += halfWidth;
          }
        }

        track.style.transform = `translate3d(-${offsetRef.current.toFixed(2)}px, 0, 0)`;
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isPaused]);

  const handlePrev = () => {
    targetNudgeRef.current -= 420;
  };

  const handleNext = () => {
    targetNudgeRef.current += 420;
  };

  return (
    <section
      id="galerie"
      className="py-24 lg:py-32 bg-[#0B0A09] text-[#F5F0E8] border-t border-[#F5F0E8]/10 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-10 border-b border-[#F5F0E8]/12">
          <div>
            <p className="text-xs tracking-[0.22em] uppercase text-[#C9A25E] font-medium">
              Galerie de la Maison
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-[#C9A25E]">
              Instants de Table &amp; Assiettes
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs text-[#F5F0E8]/60 mr-2 hidden sm:inline">
              Défilement continu
            </span>
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? 'Reprendre le défilement' : 'Mettre en pause le défilement'}
              className="w-10 h-10 flex items-center justify-center bg-[#141210] border border-[#F5F0E8]/15 text-[#F5F0E8]/85 hover:border-[#C9A25E] hover:text-[#C9A25E] transition-colors cursor-pointer"
            >
              {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Défiler vers la gauche"
              className="w-10 h-10 flex items-center justify-center bg-[#141210] border border-[#F5F0E8]/15 text-[#F5F0E8]/85 hover:border-[#C9A25E] hover:text-[#C9A25E] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Défiler vers la droite"
              className="w-10 h-10 flex items-center justify-center bg-[#141210] border border-[#F5F0E8]/15 text-[#F5F0E8]/85 hover:border-[#C9A25E] hover:text-[#C9A25E] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </ScrollReveal>
      </div>

      {/* Full-Width Continuous Horizontal Auto-Scrolling Gallery with Slow Zoom on Dishes */}
      <ScrollReveal delay={80} className="mt-12 relative w-full">
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="relative w-full"
        >
          {/* Subtle side gradient fades */}
          <div className="hidden md:block absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#0B0A09] to-transparent z-10 pointer-events-none" />
          <div className="hidden md:block absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#0B0A09] to-transparent z-10 pointer-events-none" />

          <div
            ref={trackRef}
            className="flex items-stretch gap-6 lg:gap-8 w-max px-6 will-change-transform"
          >
            {duplicatedSlides.map((slide, idx) => (
              <article
                key={`${slide.id}-${idx}`}
                className="group w-[300px] sm:w-[380px] lg:w-[430px] shrink-0 bg-[#141210] border border-[#F5F0E8]/10 flex flex-col"
              >
                <div className="overflow-hidden bg-[#0B0A09]">
                  <CroppedPhoto
                    photo={slide.photo}
                    kenBurns
                    hoverZoom
                    loading="eager"
                    className="aspect-[4/3] w-full"
                  />
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-[11px] tracking-[0.2em] uppercase text-[#C9A25E]/85">
                      {slide.category}
                    </p>
                    <h3 className="mt-2 font-serif text-xl sm:text-2xl text-[#C9A25E] group-hover:text-[#F5F0E8] transition-colors">
                      {slide.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#F5F0E8]/75 leading-relaxed">
                      {slide.description}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={120} className="max-w-6xl mx-auto px-6 lg:px-10 mt-6">
        <p className="text-xs text-[#F5F0E8]/55">
          Défilement horizontal automatique · Survolez une assiette pour mettre en pause
        </p>
      </ScrollReveal>
    </section>
  );
}
