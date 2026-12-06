import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MENU_CATEGORIES, type MenuCategoryId, type MenuItem } from '../data/restaurantData';
import { CroppedPhoto } from './CroppedPhoto';
import { ScrollReveal } from './ScrollReveal';

interface InteractiveMenuProps {
  onReserveClick: () => void;
}

export function InteractiveMenu({ onReserveClick }: InteractiveMenuProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>('entrees');
  const currentCategory =
    MENU_CATEGORIES.find((cat) => cat.id === activeCategory) ?? MENU_CATEGORIES[0];

  const [selectedItemId, setSelectedItemId] = useState<string>(currentCategory.items[0].id);

  const handleCategoryChange = (id: MenuCategoryId) => {
    setActiveCategory(id);
    const nextCat = MENU_CATEGORIES.find((c) => c.id === id);
    if (nextCat && nextCat.items.length > 0) {
      setSelectedItemId(nextCat.items[0].id);
    }
  };

  const activeItem: MenuItem =
    currentCategory.items.find((item) => item.id === selectedItemId) ?? currentCategory.items[0];

  return (
    <section id="carte" className="py-24 lg:py-32 bg-[#0B0A09] text-[#F5F0E8]">
      <div className="max-w-6xl mx-auto px-6 lg:px-10">
        {/* Editorial Heading */}
        <ScrollReveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 pb-10 border-b border-[#F5F0E8]/12">
          <div>
            <p className="text-xs tracking-[0.22em] uppercase text-[#C9A25E] font-medium">
              La Carte Interactive
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-[#C9A25E]">
              Cuisine de Saison &amp; Terroir
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#F5F0E8]/75 leading-relaxed">
            Sélectionnez une catégorie et survolez ou touchez un plat pour découvrir sa présentation en salle.
          </p>
        </ScrollReveal>

        {/* Interactive Category Tabs */}
        <ScrollReveal delay={80}>
          <div
            className="mt-8 flex flex-wrap items-center gap-2 sm:gap-4 border-b border-[#F5F0E8]/10 pb-4"
            role="tablist"
            aria-label="Catégories de la carte"
          >
            {MENU_CATEGORIES.map((category) => {
              const isActive = category.id === activeCategory;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(category.id)}
                  className={`px-5 py-2.5 text-sm font-medium transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A25E] ${
                    isActive
                      ? 'bg-[#C9A25E] text-[#0B0A09]'
                      : 'bg-[#141210] text-[#F5F0E8]/75 hover:text-[#F5F0E8] border border-[#F5F0E8]/12'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Menu Grid: Dishes on Left, Live Dish Photo on Right */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <ScrollReveal className="lg:col-span-7" delay={100}>
            <p className="text-xs text-[#F5F0E8]/60 mb-6">{currentCategory.subtitle}</p>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentCategory.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="divide-y divide-[#F5F0E8]/10 border-t border-b border-[#F5F0E8]/10"
              >
                {currentCategory.items.map((item) => {
                  const isSelected = activeItem.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setSelectedItemId(item.id)}
                      onFocus={() => setSelectedItemId(item.id)}
                      onClick={() => setSelectedItemId(item.id)}
                      className={`w-full text-left py-5 px-4 -mx-4 transition-colors duration-200 cursor-pointer block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A25E] ${
                        isSelected
                          ? 'bg-[#141210] border-l-0'
                          : 'hover:bg-[#141210]/60'
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="font-serif text-lg sm:text-xl text-[#C9A25E] font-medium">
                          {item.name}
                        </h3>
                        <span className="font-serif text-lg sm:text-xl text-[#C9A25E] font-semibold tabular-nums shrink-0">
                          {item.price}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm text-[#F5F0E8]/80 leading-relaxed max-w-xl">
                        {item.description}
                      </p>
                      {item.note && (
                        <p className="mt-2 text-xs tracking-wide text-[#C9A25E]/85">
                          {item.note}
                        </p>
                      )}
                    </button>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </ScrollReveal>

          {/* Sticky Editorial Plate Showcase Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <ScrollReveal delay={140}>
              <div className="bg-[#141210] border border-[#C9A25E]/20 p-4 sm:p-5 text-[#F5F0E8]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeItem.id}
                    initial={{ opacity: 0.5, scale: 0.99 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.5 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {activeItem.photo && (
                      <div className="group">
                        <CroppedPhoto
                          photo={activeItem.photo}
                          hoverZoom
                          className="aspect-[4/3] w-full"
                        />
                      </div>
                    )}
                    <div className="pt-5 pb-2 px-1">
                      <div className="flex items-baseline justify-between gap-4">
                        <h4 className="font-serif text-xl text-[#C9A25E]">{activeItem.name}</h4>
                        <span className="font-serif text-lg text-[#C9A25E] tabular-nums shrink-0">
                          {activeItem.price}
                        </span>
                      </div>
                      <p className="mt-2 text-xs sm:text-sm text-[#F5F0E8]/80 leading-relaxed">
                        {activeItem.description}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-5 flex items-center justify-between text-xs text-[#F5F0E8]/65">
                <span>Service sur place · Midi &amp; Soir</span>
                <button
                  type="button"
                  onClick={onReserveClick}
                  className="font-medium text-[#C9A25E] underline underline-offset-4 decoration-[#C9A25E] hover:text-[#F5F0E8] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Réserver pour goûter
                </button>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
