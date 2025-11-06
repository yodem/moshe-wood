'use client';

import { useTranslations, useLocale } from 'next-intl';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import React, { useState, useEffect, useCallback } from 'react';
import useEmblaCarousel from 'embla-carousel-react';

interface CatalogImage {
  url: string;
  titleKey: string;
  descriptionKey: string;
  price: number;
}

interface CatalogSection {
  sectionKey: string;
  images: CatalogImage[];
}

const catalogData: CatalogSection[] = [
  {
    sectionKey: 'riverTables',
    images: [
      {
        url: '/images/product1.jpg',
        titleKey: 'item1.title',
        descriptionKey: 'item1.description',
        price: 2500,
      },
      {
        url: '/images/product2.jpg',
        titleKey: 'item2.title',
        descriptionKey: 'item2.description',
        price: 2800,
      },
      {
        url: '/images/product3.jpg',
        titleKey: 'item3.title',
        descriptionKey: 'item3.description',
        price: 3200,
      },
      {
        url: '/images/product1.jpg',
        titleKey: 'item4.title',
        descriptionKey: 'item4.description',
        price: 2900,
      },
      {
        url: '/images/product2.jpg',
        titleKey: 'item5.title',
        descriptionKey: 'item5.description',
        price: 3100,
      },
    ],
  },
  {
    sectionKey: 'coffeeTables',
    images: [
      {
        url: '/images/product4.jpg',
        titleKey: 'item1.title',
        descriptionKey: 'item1.description',
        price: 1200,
      },
      {
        url: '/images/product5.jpg',
        titleKey: 'item2.title',
        descriptionKey: 'item2.description',
        price: 950,
      },
      {
        url: '/images/product6.jpg',
        titleKey: 'item3.title',
        descriptionKey: 'item3.description',
        price: 1100,
      },
      {
        url: '/images/product4.jpg',
        titleKey: 'item4.title',
        descriptionKey: 'item4.description',
        price: 1350,
      },
      {
        url: '/images/product5.jpg',
        titleKey: 'item5.title',
        descriptionKey: 'item5.description',
        price: 1250,
      },
    ],
  },
  {
    sectionKey: 'wallArt',
    images: [
      {
        url: '/images/product6.jpg',
        titleKey: 'item1.title',
        descriptionKey: 'item1.description',
        price: 450,
      },
      {
        url: '/images/product1.jpg',
        titleKey: 'item2.title',
        descriptionKey: 'item2.description',
        price: 680,
      },
      {
        url: '/images/product2.jpg',
        titleKey: 'item3.title',
        descriptionKey: 'item3.description',
        price: 550,
      },
      {
        url: '/images/product3.jpg',
        titleKey: 'item4.title',
        descriptionKey: 'item4.description',
        price: 520,
      },
      {
        url: '/images/product4.jpg',
        titleKey: 'item5.title',
        descriptionKey: 'item5.description',
        price: 620,
      },
    ],
  },
];

function ImageModal({
  isOpen,
  onClose,
  imageUrl,
  title,
  description,
  price,
  isRTL,
  gradient,
  t,
}: {
  isOpen: boolean;
  onClose: () => void;
  imageUrl: string;
  title: string;
  description: string;
  price: number;
  isRTL: boolean;
  gradient: string;
  t: ReturnType<typeof useTranslations>;
}) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      
      const handleEscape = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          onClose();
        }
      };
      
      window.addEventListener('keydown', handleEscape);
      return () => {
        window.removeEventListener('keydown', handleEscape);
        document.body.style.overflow = 'unset';
      };
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 dark:bg-black/90 backdrop-blur-sm p-4"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className={`relative max-w-4xl w-full max-h-[90vh] bg-white dark:bg-stone-900 rounded-2xl shadow-2xl overflow-hidden ${isRTL ? 'text-right' : 'text-left'}`}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className={`absolute top-4 ${isRTL ? 'left-4' : 'right-4'} z-10 p-2 rounded-full bg-white/90 dark:bg-stone-900/90 backdrop-blur-sm shadow-lg hover:bg-white dark:hover:bg-stone-800 transition-all duration-300 border border-stone-200 dark:border-stone-700`}
            aria-label="Close"
          >
            <svg
              className="w-5 h-5 text-stone-800 dark:text-stone-200"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Image */}
          <div className="relative w-full h-[60vh] bg-stone-100 dark:bg-stone-800">
            <Image
              src={imageUrl}
              alt={title}
              fill
              className="object-contain"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.style.display = 'none';
                const parent = target.parentElement;
                if (parent) {
                  const fallback = document.createElement('div');
                  fallback.className = 'w-full h-full flex items-center justify-center text-stone-700 dark:text-stone-300 text-6xl font-bold';
                  fallback.textContent = '📦';
                  parent.appendChild(fallback);
                }
              }}
            />
          </div>

          {/* Content */}
          <div className="p-6 sm:p-8">
            <h3 className="text-2xl sm:text-3xl font-bold text-black dark:text-white mb-3">
              {title}
            </h3>
            <p className="text-base sm:text-lg text-stone-600 dark:text-stone-400 mb-4">
              {description}
            </p>
            <div className={`flex items-center justify-between pt-4 border-t border-stone-200 dark:border-stone-800 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <div className={isRTL ? 'text-right' : 'text-left'}>
                <span className="text-sm text-stone-500 dark:text-stone-500 uppercase tracking-wide">
                  {t('price')}
                </span>
                <p className={`text-2xl sm:text-3xl font-bold bg-gradient-to-r ${gradient} bg-clip-text text-transparent`}>
                  {'$'}{price.toLocaleString()}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

function CatalogCarousel({
  images,
  sectionKey,
  gradient,
  isRTL,
  t,
  getItemTitle,
  getItemDescription,
}: {
  images: CatalogImage[];
  sectionKey: string;
  gradient: string;
  isRTL: boolean;
  t: ReturnType<typeof useTranslations>;
  getItemTitle: (sectionKey: string, titleKey: string) => string;
  getItemDescription: (sectionKey: string, descriptionKey: string) => string;
}) {
  const [selectedImage, setSelectedImage] = useState<CatalogImage | null>(null);
  const [slidesToShow, setSlidesToShow] = useState(1);
  const [prevBtnEnabled, setPrevBtnEnabled] = useState(false);
  const [nextBtnEnabled, setNextBtnEnabled] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      align: 'start',
      slidesToScroll: 1,
      containScroll: 'trimSnaps',
      direction: isRTL ? 'rtl' : 'ltr',
      loop: true,
    },
    []
  );

  // Update slidesToShow based on breakpoints
  useEffect(() => {
    const updateSlidesToShow = () => {
      if (window.innerWidth >= 1024) {
        setSlidesToShow(3);
      } else if (window.innerWidth >= 768) {
        setSlidesToShow(2);
      } else {
        setSlidesToShow(1);
      }
    };

    updateSlidesToShow();
    window.addEventListener('resize', updateSlidesToShow);
    return () => window.removeEventListener('resize', updateSlidesToShow);
  }, []);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setPrevBtnEnabled(emblaApi.canScrollPrev());
    setNextBtnEnabled(emblaApi.canScrollNext());
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    
    // Set initial state
    const updateState = () => {
      setPrevBtnEnabled(emblaApi.canScrollPrev());
      setNextBtnEnabled(emblaApi.canScrollNext());
      setSelectedIndex(emblaApi.selectedScrollSnap());
    };
    
    updateState();
    emblaApi.on('select', updateState);
    emblaApi.on('reInit', updateState);
    
    return () => {
      emblaApi.off('select', updateState);
      emblaApi.off('reInit', updateState);
    };
  }, [emblaApi]);

  const getCardWidth = () => {
    if (slidesToShow === 1) return 'w-full';
    if (slidesToShow === 2) return 'w-[calc(50%-0.375rem)]';
    return 'w-[calc(33.333%-0.5rem)]';
  };

  return (
    <div className="relative w-full">
      {/* Embla Carousel */}
      <div className="embla overflow-hidden" ref={emblaRef}>
        <div className="embla__container flex gap-3 lg:gap-6 pl-2 sm:pl-3 lg:pl-4 pr-2 sm:pr-3 lg:pr-4">
          {images.map((image, index) => {
            const imageId = `${sectionKey}-${index}`;

            return (
              <div
                key={imageId}
                className={`embla__slide flex-shrink-0 ${getCardWidth()}`}
              >
                <div className="relative overflow-hidden rounded-2xl bg-white dark:bg-stone-900 shadow-xl dark:shadow-stone-900/50 hover:shadow-2xl dark:hover:shadow-black/50 transition-all duration-500 border-2 border-stone-200 dark:border-stone-800 hover:border-opacity-60 dark:hover:border-opacity-60 h-full flex flex-col">
                  {/* Colorful accent border on hover */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-r ${gradient} opacity-0 hover:opacity-10 transition-opacity duration-500 rounded-2xl -z-10`}
                  />

                  {/* Image Container - Fixed height for consistency */}
                  <div className="relative h-72 sm:h-72 md:h-80 lg:h-80 w-full overflow-hidden flex-shrink-0 bg-stone-100 dark:bg-stone-800">
                    <Image
                      src={image.url}
                      alt={getItemTitle(sectionKey, image.titleKey)}
                      fill
                      className="object-cover transition-transform duration-700 hover:scale-105"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = 'none';
                        const parent = target.parentElement;
                        if (parent) {
                          const fallback = document.createElement('div');
                          fallback.className = 'w-full h-full flex items-center justify-center text-stone-700 dark:text-stone-300 text-4xl sm:text-5xl font-bold bg-gradient-to-br from-stone-200 to-stone-400 dark:from-stone-700 dark:to-stone-900';
                          fallback.textContent = '📦';
                          parent.appendChild(fallback);
                        }
                      }}
                    />
                  </div>

                  {/* Content Card - Fixed height for consistency */}
                  <div className="p-4 sm:p-5 md:p-6 bg-white dark:bg-stone-900 flex flex-col h-[200px] sm:h-[220px] md:h-[240px]">
                    <h4 className={`text-lg sm:text-xl md:text-2xl font-bold text-black dark:text-white mb-2 hover:bg-gradient-to-r ${gradient} hover:bg-clip-text hover:text-transparent transition-all duration-300`}>
                      {getItemTitle(sectionKey, image.titleKey)}
                    </h4>
                    <p className="text-xs sm:text-sm md:text-base text-stone-600 dark:text-stone-400 mb-4 line-clamp-2">
                      {getItemDescription(sectionKey, image.descriptionKey)}
                    </p>
                    
                    {/* Price and CTA */}
                    <div className={`flex items-center justify-between pt-4 border-t border-stone-200 dark:border-stone-800 mt-auto ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <div className={isRTL ? 'text-right' : 'text-left'}>
                        <span className="text-xs sm:text-sm text-stone-500 dark:text-stone-500 uppercase tracking-wide">
                          {t('price')}
                        </span>
                        <p className={`text-lg sm:text-xl md:text-2xl font-bold bg-gradient-to-r ${gradient} bg-clip-text text-transparent`}>
                          {'$'}{image.price.toLocaleString()}
                        </p>
                      </div>
                      <motion.button
                        onClick={() => setSelectedImage(image)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className={`px-3 py-1.5 sm:px-4 sm:py-2 md:px-5 md:py-2.5 bg-gradient-to-r ${gradient} hover:opacity-90 text-white dark:text-stone-900 font-semibold rounded-lg shadow-md hover:shadow-lg transition-all duration-300 text-xs sm:text-sm md:text-base`}
                      >
                        {t('viewDetails')}
                      </motion.button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Navigation Arrows - Only show on desktop */}
      {slidesToShow > 1 && images.length > slidesToShow && (
        <>
          <button
            onClick={scrollPrev}
            className={`hidden md:flex absolute top-1/2 ${isRTL ? 'right-4' : 'left-4'} -translate-y-1/2 z-10 p-2 sm:p-3 rounded-full bg-white/90 dark:bg-stone-900/90 backdrop-blur-sm shadow-lg hover:bg-white dark:hover:bg-stone-800 transition-all duration-300 border border-stone-200 dark:border-stone-700`}
            aria-label={isRTL ? 'הבא' : 'Previous'}
          >
            <svg
              className={`w-5 h-5 sm:w-6 sm:h-6 text-stone-800 dark:text-stone-200 ${isRTL ? 'rotate-180' : ''}`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={scrollNext}
            className={`hidden md:flex absolute top-1/2 ${isRTL ? 'left-4' : 'right-4'} -translate-y-1/2 z-10 p-2 sm:p-3 rounded-full bg-white/90 dark:bg-stone-900/90 backdrop-blur-sm shadow-lg hover:bg-white dark:hover:bg-stone-800 transition-all duration-300 border border-stone-200 dark:border-stone-700`}
            aria-label={isRTL ? 'קודם' : 'Next'}
          >
            <svg
              className={`w-5 h-5 sm:w-6 sm:h-6 text-stone-800 dark:text-stone-200 ${isRTL ? 'rotate-180' : ''}`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </>
      )}

      {/* Mobile Navigation Dots */}
      {slidesToShow === 1 && images.length > 1 && (
        <div className="flex justify-center gap-2 mt-4 sm:mt-6">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => emblaApi?.scrollTo(index)}
              className={`w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full transition-all duration-300 ${
                selectedIndex === index
                  ? `bg-gradient-to-r ${gradient} w-6 sm:w-8`
                  : 'bg-stone-300 dark:bg-stone-700'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}

      {/* Image Modal */}
      {selectedImage && (
        <ImageModal
          isOpen={!!selectedImage}
          onClose={() => setSelectedImage(null)}
          imageUrl={selectedImage.url}
          title={getItemTitle(sectionKey, selectedImage.titleKey)}
          description={getItemDescription(sectionKey, selectedImage.descriptionKey)}
          price={selectedImage.price}
          isRTL={isRTL}
          gradient={gradient}
          t={t}
        />
      )}
    </div>
  );
}

export default function Catalog() {
  const t = useTranslations('catalog');
  const locale = useLocale();
  const isRTL = locale === 'he';

  const getSectionTitle = (sectionKey: string) => {
    return t(`sections.${sectionKey}.title`);
  };

  const getItemTitle = (sectionKey: string, titleKey: string) => {
    return t(`sections.${sectionKey}.items.${titleKey}`);
  };

  const getItemDescription = (sectionKey: string, descriptionKey: string) => {
    return t(`sections.${sectionKey}.items.${descriptionKey}`);
  };

  return (
    <section
      id="catalog"
      className="py-8 sm:py-12 md:py-16 lg:py-20 wood-gradient-light dark:wood-gradient-dark"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 sm:mb-12 md:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-black dark:text-white mb-2 sm:mb-3 md:mb-4">
            {t('title')}
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-black dark:text-white px-4">
            {t('subtitle')}
          </p>
        </motion.div>

        {/* Catalog Sections */}
        <div className="space-y-16 sm:space-y-20 md:space-y-24 lg:space-y-32">
          {catalogData.map((section, sectionIndex) => {
            const sectionTitle = getSectionTitle(section.sectionKey);
            // Single gentle color scheme for all sections
            const gradient = 'from-amber-200 via-orange-200 to-amber-300 dark:from-amber-700 dark:via-orange-700 dark:to-amber-800';

            return (
            <motion.div
                key={section.sectionKey}
                initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: sectionIndex * 0.1 }}
                className="relative"
              >
                {/* Section Title */}
                <div className={`mb-6 sm:mb-8 md:mb-12 ${isRTL ? 'text-right' : 'text-left'}`}>
                  <motion.h3
                    initial={{ opacity: 0, x: isRTL ? 30 : -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-black dark:text-white mb-2 relative inline-block"
                  >
                    {sectionTitle}
                    <motion.span
                      initial={{ width: 0 }}
                      whileInView={{ width: '100%' }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 0.2 }}
                      className={`absolute bottom-0 ${isRTL ? 'right-0' : 'left-0'} h-0.5 sm:h-1 bg-gradient-to-r ${gradient} rounded-full opacity-60`}
                    />
                  </motion.h3>
                </div>

                {/* Carousel */}
                <CatalogCarousel
                  images={section.images}
                  sectionKey={section.sectionKey}
                  gradient={gradient}
                  isRTL={isRTL}
                  t={t}
                  getItemTitle={getItemTitle}
                  getItemDescription={getItemDescription}
              />
            </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}