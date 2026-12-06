import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Volume2, VolumeX, ArrowDown } from 'lucide-react';
import {
  HERO_PHOTO,
  RESTAURANT_INFO,
  SIGNATURE_SHOWCASE,
  WALK_CHAPTERS,
} from './data/restaurantData';
import { CroppedPhoto } from './components/CroppedPhoto';
import { DoorEntrance } from './components/DoorEntrance';
import { InteractiveMenu } from './components/InteractiveMenu';
import { AnimatedGallery } from './components/AnimatedGallery';
import { ReservationModal } from './components/ReservationModal';
import { SignatureFooter } from './components/SignatureFooter';
import { ScrollReveal } from './components/ScrollReveal';
import { bistrotJazzAudio } from './utils/jazzAudio';

export default function App() {
  const [isReservationOpen, setIsReservationOpen] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  const heroSectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroSectionRef,
    offset: ['start start', 'end start'],
  });
  const heroScale = useTransform(heroScroll, [0, 1], [1, 1.12]);
  const heroTextY = useTransform(heroScroll, [0, 1], ['0%', '18%']);
  const heroOpacity = useTransform(heroScroll, [0, 0.85], [1, 0.15]);

  const handleToggleMusic = async () => {
    const playing = await bistrotJazzAudio.toggle();
    setIsMusicPlaying(playing);
  };

  return (
    <div className="min-h-screen bg-[#0B0A09] text-[#F5F0E8] relative">
      {/* 1. Opening Doors Screen */}
      <DoorEntrance />

      {/* 2. Clean 3-Zone Top Navigation Bar */}
      <header className="fixed top-0 inset-x-0 z-40 bg-[#0B0A09]/85 backdrop-blur-md border-b border-[#F5F0E8]/10 text-[#F5F0E8]">
        <div className="max-w-6xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-8">
          <a
            href="#accueil"
            className="font-serif text-lg sm:text-xl tracking-tight text-[#C9A25E] whitespace-nowrap shrink-0 hover:text-[#F5F0E8] transition-colors"
          >
            La Maison des Halles
          </a>

          <nav
            className="hidden md:flex items-center gap-7 text-sm text-[#F5F0E8]/80"
            aria-label="Navigation principale"
          >
            <a
              href="#parcours"
              className="hover:text-[#C9A25E] hover:underline underline-offset-8 decoration-[#C9A25E] transition-colors whitespace-nowrap shrink-0"
            >
              La Maison
            </a>
            <a
              href="#carte"
              className="hover:text-[#C9A25E] hover:underline underline-offset-8 decoration-[#C9A25E] transition-colors whitespace-nowrap shrink-0"
            >
              La Carte
            </a>
            <a
              href="#galerie"
              className="hover:text-[#C9A25E] hover:underline underline-offset-8 decoration-[#C9A25E] transition-colors whitespace-nowrap shrink-0"
            >
              Galerie
            </a>
            <a
              href="#infos"
              className="hover:text-[#C9A25E] hover:underline underline-offset-8 decoration-[#C9A25E] transition-colors whitespace-nowrap shrink-0"
            >
              Infos
            </a>
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => setIsReservationOpen(true)}
              className="px-4 py-2 bg-[#C9A25E] text-[#0B0A09] text-xs sm:text-sm font-medium hover:bg-[#D6B476] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A25E]"
            >
              Réserver
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* 3. Hero Section — Ken Burns + Parallax Depth Reveal */}
        <section
          id="accueil"
          ref={heroSectionRef}
          className="relative min-h-[92vh] w-full flex items-center justify-center overflow-hidden bg-[#0B0A09]"
        >
          <motion.div
            style={{ scale: heroScale }}
            className="absolute inset-0 w-full h-full will-change-transform"
          >
            <CroppedPhoto
              photo={HERO_PHOTO}
              kenBurns
              loading="eager"
              className="w-full h-full"
            />
          </motion.div>

          {/* Contrast Scrim */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0A09]/90 via-[#0B0A09]/55 to-[#0B0A09]/60 pointer-events-none" />

          <motion.div
            style={{ y: heroTextY, opacity: heroOpacity }}
            className="relative z-10 max-w-4xl mx-auto px-6 text-center text-[#F5F0E8] pt-16"
          >
            <ScrollReveal>
              <p className="text-xs sm:text-sm tracking-[0.26em] uppercase text-[#C9A25E] font-medium">
                {RESTAURANT_INFO.address} · {RESTAURANT_INFO.postalCity}
              </p>
              <h1 className="mt-5 font-serif text-4xl sm:text-6xl lg:text-[4.25rem] font-normal leading-[1.08] tracking-tight text-[#C9A25E]">
                Bienvenue à La Maison des Halles
              </h1>
              <p className="mt-6 max-w-xl mx-auto text-sm sm:text-base text-[#F5F0E8]/90 leading-relaxed">
                Une table de terroir et de caractère au cœur de Tours, entre poutres séculaires, viandes d’exception et grands crus de Loire.
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-5">
                <button
                  type="button"
                  onClick={() => setIsReservationOpen(true)}
                  className="px-7 py-3.5 bg-[#C9A25E] text-[#0B0A09] text-sm font-medium tracking-wide hover:bg-[#D6B476] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A25E]"
                >
                  Réserver une table
                </button>
                <a
                  href="#parcours"
                  className="inline-flex items-center gap-2 px-5 py-3.5 text-sm text-[#F5F0E8] bg-[#141210]/70 border border-[#F5F0E8]/25 hover:border-[#C9A25E] hover:text-[#C9A25E] transition-colors whitespace-nowrap"
                >
                  <span>Visiter la salle</span>
                  <ArrowDown className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </ScrollReveal>
          </motion.div>
        </section>

        {/* 4. Scrollytelling Walkthrough — Advancing Into the Restaurant */}
        <section id="parcours" className="py-24 lg:py-32 bg-[#0B0A09] text-[#F5F0E8]">
          <div className="max-w-6xl mx-auto px-6 lg:px-10">
            <ScrollReveal className="max-w-2xl pb-16">
              <p className="text-xs tracking-[0.22em] uppercase text-[#C9A25E] font-medium">
                Visite Virtuelle · Pas à Pas
              </p>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-[#C9A25E]">
                Avancer dans la Maison jusqu’à votre table
              </h2>
            </ScrollReveal>

            <div className="space-y-24 lg:space-y-32">
              {WALK_CHAPTERS.map((chapter, idx) => (
                <WalkthroughStage
                  key={chapter.index}
                  chapter={chapter}
                  reversed={idx % 2 === 1}
                />
              ))}
            </div>
          </div>
        </section>

        {/* 5. Signature Plates Showcase */}
        <section className="py-24 lg:py-32 bg-[#0B0A09] text-[#F5F0E8] border-t border-[#F5F0E8]/10">
          <div className="max-w-6xl mx-auto px-6 lg:px-10">
            <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#F5F0E8]/12">
              <div>
                <p className="text-xs tracking-[0.22em] uppercase text-[#C9A25E] font-medium">
                  Savoir-Faire &amp; Cuissons
                </p>
                <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-[#C9A25E]">
                  Les Assiettes Signature
                </h2>
              </div>
              <p className="max-w-md text-sm text-[#F5F0E8]/75 leading-relaxed">
                Des classiques tourangeaux servis en cocotte de cuivre aux pièces de bœuf maturées à partager.
              </p>
            </ScrollReveal>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12">
              {SIGNATURE_SHOWCASE.map((dish, i) => (
                <ScrollReveal key={dish.title} delay={i * 90}>
                  <article className="group bg-[#141210] border border-[#F5F0E8]/10 p-5 h-full">
                    <div className="overflow-hidden bg-[#0B0A09]">
                      <CroppedPhoto
                        photo={dish.photo}
                        hoverZoom
                        className="aspect-[4/3] w-full"
                      />
                    </div>
                    <div className="pt-5 flex items-baseline justify-between gap-4">
                      <h3 className="font-serif text-2xl text-[#C9A25E] group-hover:text-[#F5F0E8] transition-colors">
                        {dish.title}
                      </h3>
                      <span className="font-serif text-xl text-[#C9A25E] tabular-nums shrink-0">
                        {dish.price}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-[#F5F0E8]/80 leading-relaxed">
                      {dish.subtitle}
                    </p>
                    <p className="mt-2.5 text-xs text-[#C9A25E]/85">{dish.note}</p>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Interactive Menu */}
        <InteractiveMenu onReserveClick={() => setIsReservationOpen(true)} />

        {/* 7. Animated Photo Carousel */}
        <AnimatedGallery />
      </main>

      {/* 8. Practical Info, Reviews & Animated Golden Calligraphic Signature */}
      <SignatureFooter onReserveClick={() => setIsReservationOpen(true)} />

      {/* 9. Discreet Bottom-Right Web Audio Piano/Jazz Button */}
      <button
        type="button"
        onClick={handleToggleMusic}
        aria-label={
          isMusicPlaying
            ? 'Couper la musique d’ambiance'
            : 'Activer la musique d’ambiance piano jazz'
        }
        aria-pressed={isMusicPlaying}
        className="fixed bottom-5 right-5 z-40 h-10 px-4 bg-[#141210]/95 backdrop-blur-md text-[#F5F0E8] border border-[#C9A25E]/45 shadow-lg flex items-center gap-2.5 text-xs font-medium hover:border-[#C9A25E] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A25E]"
      >
        {isMusicPlaying ? (
          <>
            <span className="flex items-end gap-[2px] h-3.5" aria-hidden="true">
              <span className="w-[2px] h-full bg-[#C9A25E] origin-bottom animate-eq-1" />
              <span className="w-[2px] h-full bg-[#C9A25E] origin-bottom animate-eq-2" />
              <span className="w-[2px] h-full bg-[#C9A25E] origin-bottom animate-eq-3" />
            </span>
            <span>Ambiance Jazz · Pause</span>
            <Volume2 className="w-3.5 h-3.5 text-[#C9A25E]" aria-hidden="true" />
          </>
        ) : (
          <>
            <VolumeX className="w-3.5 h-3.5 text-[#C9A25E]" aria-hidden="true" />
            <span>Musique Piano</span>
          </>
        )}
      </button>

      {/* 10. Interactive Reservation Modal */}
      <ReservationModal
        isOpen={isReservationOpen}
        onClose={() => setIsReservationOpen(false)}
      />
    </div>
  );
}

interface WalkthroughStageProps {
  chapter: (typeof WALK_CHAPTERS)[number];
  reversed: boolean;
}

function WalkthroughStage({ chapter, reversed }: WalkthroughStageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const imageDepthScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.0, 1.07, 1.12]);
  const textShiftY = useTransform(scrollYProgress, [0, 1], [18, -16]);

  return (
    <ScrollReveal>
      <div
        ref={ref}
        className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center bg-[#141210] border border-[#F5F0E8]/10 p-6 lg:p-8"
      >
        <div className={`lg:col-span-7 ${reversed ? 'lg:order-2' : 'lg:order-1'}`}>
          <div className="group overflow-hidden bg-[#0B0A09]">
            <motion.div style={{ scale: imageDepthScale }} className="will-change-transform">
              <CroppedPhoto
                photo={chapter.photo}
                hoverZoom
                className="aspect-[16/10] w-full"
              />
            </motion.div>
          </div>
        </div>

        <motion.div
          style={{ y: textShiftY }}
          className={`lg:col-span-5 ${reversed ? 'lg:order-1' : 'lg:order-2'}`}
        >
          <ScrollReveal delay={100}>
            <p className="text-xs tracking-[0.2em] uppercase text-[#C9A25E] font-medium tabular-nums">
              {chapter.index}. {chapter.eyebrow}
            </p>
            <h3 className="mt-3 font-serif text-2xl sm:text-3xl text-[#C9A25E] leading-snug">
              {chapter.title}
            </h3>
            <p className="mt-4 text-sm sm:text-base text-[#F5F0E8]/80 leading-relaxed">
              {chapter.description}
            </p>
            <div className="mt-6 pt-4 border-t border-[#F5F0E8]/10 text-xs text-[#F5F0E8]/60">
              {chapter.detail}
            </div>
          </ScrollReveal>
        </motion.div>
      </div>
    </ScrollReveal>
  );
}
