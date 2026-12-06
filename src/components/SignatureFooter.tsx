import { useEffect, useRef, useState } from 'react';
import { Calendar, Clock, Instagram, Facebook, Mail, MapPin, Phone } from 'lucide-react';
import { GUEST_REVIEWS, RESTAURANT_INFO } from '../data/restaurantData';
import { ScrollReveal } from './ScrollReveal';

interface SignatureFooterProps {
  onReserveClick: () => void;
}

export function SignatureFooter({ onReserveClick }: SignatureFooterProps) {
  const signatureRef = useRef<HTMLDivElement>(null);
  const [isSignatureVisible, setIsSignatureVisible] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return false;
  });

  useEffect(() => {
    const el = signatureRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setIsSignatureVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsSignatureVisible(entry.isIntersecting);
      },
      {
        threshold: 0.25,
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <footer id="infos" className="bg-[#0B0A09] text-[#F5F0E8] border-t border-[#F5F0E8]/10">
      {/* Guest Proof + Reservation & Practical Info */}
      <div className="max-w-6xl mx-auto px-6 lg:px-10 py-24 lg:py-28">
        {/* Authentic Guest Reviews Strip */}
        <div className="pb-16 border-b border-[#F5F0E8]/10">
          <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs tracking-[0.22em] uppercase text-[#C9A25E] font-medium">
                La Parole des Convives
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#C9A25E]">
                Plébiscitée à Tours
              </h2>
            </div>
            <p className="text-sm text-[#F5F0E8]/75 tabular-nums">
              Note Google {RESTAURANT_INFO.rating} · {RESTAURANT_INFO.reviewCount}
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {GUEST_REVIEWS.map((review, i) => (
              <ScrollReveal key={review.author} delay={i * 90}>
                <blockquote className="p-6 bg-[#141210] border border-[#F5F0E8]/10 flex flex-col justify-between h-full">
                  <p className="font-serif italic text-base text-[#F5F0E8]/90 leading-relaxed">
                    « {review.quote} »
                  </p>
                  <footer className="mt-5 pt-4 border-t border-[#F5F0E8]/10 text-xs text-[#F5F0E8]/65">
                    <span className="font-medium text-[#C9A25E]">{review.author}</span>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    <span>{review.context}</span>
                  </footer>
                </blockquote>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Practical Details & Reservation CTA */}
        <div className="pt-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          <ScrollReveal className="lg:col-span-5">
            <p className="text-xs tracking-[0.22em] uppercase text-[#C9A25E] font-medium">
              Votre Table vous Attend
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl text-[#C9A25E]">
              Réservation &amp; Informations Pratiques
            </h2>
            <p className="mt-4 text-sm text-[#F5F0E8]/75 leading-relaxed max-w-md">
              Pour un déjeuner d’affaires, un dîner en tête-à-tête ou une côte de bœuf à partager sous les poutres séculaires des Halles.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onReserveClick}
                className="inline-flex items-center gap-2.5 px-7 py-4 bg-[#C9A25E] text-[#0B0A09] text-sm font-medium tracking-wide hover:bg-[#D6B476] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A25E]"
              >
                <Calendar className="w-4 h-4" aria-hidden="true" />
                <span>Réserver une table</span>
              </button>

              <a
                href={RESTAURANT_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-5 py-4 bg-[#141210] border border-[#F5F0E8]/15 text-sm font-medium text-[#F5F0E8] hover:border-[#C9A25E] transition-colors tabular-nums whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[#C9A25E]" aria-hidden="true" />
                <span>{RESTAURANT_INFO.phoneDisplay}</span>
              </a>
            </div>
          </ScrollReveal>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8 lg:pl-8">
            <ScrollReveal delay={80}>
              <div className="p-6 bg-[#141210] border border-[#F5F0E8]/10 space-y-3 h-full">
                <div className="flex items-center gap-2 text-xs tracking-[0.18em] uppercase text-[#C9A25E] font-medium">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Horaires d’Ouverture</span>
                </div>
                <div className="space-y-1.5 text-sm text-[#F5F0E8]/85 tabular-nums">
                  <p>
                    <span className="font-medium text-[#F5F0E8]">Mar – Jeu :</span>{' '}
                    12h00–13h30 / 19h30–22h00
                  </p>
                  <p>
                    <span className="font-medium text-[#F5F0E8]">Ven – Sam :</span>{' '}
                    12h00–13h30 / 19h30–22h30
                  </p>
                </div>
                <p className="text-xs text-[#F5F0E8]/60">
                  {RESTAURANT_INFO.closedDays}
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={140}>
              <div className="p-6 bg-[#141210] border border-[#F5F0E8]/10 space-y-3 h-full">
                <div className="flex items-center gap-2 text-xs tracking-[0.18em] uppercase text-[#C9A25E] font-medium">
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Adresse &amp; Accès</span>
                </div>
                <p className="text-sm text-[#F5F0E8] font-medium">
                  {RESTAURANT_INFO.address}
                </p>
                <p className="text-sm text-[#F5F0E8]/80">
                  {RESTAURANT_INFO.postalCity}
                </p>
                <a
                  href={`mailto:${RESTAURANT_INFO.email}`}
                  className="inline-flex items-center gap-1.5 text-xs text-[#C9A25E] hover:underline"
                >
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{RESTAURANT_INFO.email}</span>
                </a>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={180} className="sm:col-span-2">
              <div className="pt-4 border-t border-[#F5F0E8]/10 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs text-[#F5F0E8]/65">
                  Suivre l’actualité de la salle et des vins de la Cave
                </span>
                <div className="flex items-center gap-3">
                  <a
                    href={RESTAURANT_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram La Maison des Halles"
                    className="w-10 h-10 flex items-center justify-center bg-[#141210] border border-[#F5F0E8]/15 text-[#F5F0E8]/80 hover:border-[#C9A25E] hover:text-[#C9A25E] transition-colors"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                  <a
                    href={RESTAURANT_INFO.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook La Maison des Halles"
                    className="w-10 h-10 flex items-center justify-center bg-[#141210] border border-[#F5F0E8]/15 text-[#F5F0E8]/80 hover:border-[#C9A25E] hover:text-[#C9A25E] transition-colors"
                  >
                    <Facebook className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>

      {/* Reversible Progressive Calligraphic Signature Finale */}
      <div
        ref={signatureRef}
        className="bg-[#0B0A09] text-[#F5F0E8] border-t border-[#F5F0E8]/10 py-20 sm:py-28 px-6 text-center overflow-hidden"
      >
        <div className="max-w-4xl mx-auto">
          <div
            style={{
              opacity: isSignatureVisible ? 1 : 0,
              transform: isSignatureVisible ? 'scaleX(1)' : 'scaleX(0)',
              transition: 'opacity 0.8s ease-out, transform 0.9s ease-out',
            }}
            className="mx-auto h-px w-24 bg-[#C9A25E]/60 origin-center mb-8"
          />

          <p
            style={{
              fontFamily: 'var(--font-script)',
              clipPath: isSignatureVisible ? 'inset(0 0% 0 0)' : 'inset(0 100% 0 0)',
              opacity: isSignatureVisible ? 1 : 0,
              transform: isSignatureVisible ? 'translate3d(0, 0, 0)' : 'translate3d(0, 30px, 0)',
              transition: isSignatureVisible
                ? 'clip-path 2.2s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.8s ease-out, transform 0.8s ease-out'
                : 'clip-path 0.6s ease-out, opacity 0.6s ease-out, transform 0.6s ease-out',
              willChange: 'clip-path, opacity, transform',
            }}
            className="text-5xl sm:text-7xl lg:text-[5.5rem] text-[#C9A25E] leading-tight py-2 select-none"
          >
            La Maison des Halles
          </p>

          <div
            style={{
              opacity: isSignatureVisible ? 1 : 0,
              transform: isSignatureVisible ? 'translate3d(0, 0, 0)' : 'translate3d(0, 30px, 0)',
              transition: 'opacity 0.8s ease-out, transform 0.8s ease-out',
              transitionDelay: isSignatureVisible ? '450ms' : '0ms',
            }}
            className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-[#F5F0E8]/60"
          >
            <span>19 Place des Halles, 37000 Tours</span>
            <span aria-hidden="true">·</span>
            <span>Bistrot Gastronomique</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{RESTAURANT_INFO.phoneDisplay}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
