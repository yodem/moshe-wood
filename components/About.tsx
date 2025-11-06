'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import Image from 'next/image';

export default function About() {
  const t = useTranslations('about');

  return (
    <section
      id="about"
      className="py-12 sm:py-16 lg:py-20 bg-white dark:bg-black"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 sm:mb-12"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-black dark:text-white mb-4">
            {t('title')}
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 sm:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="flex justify-center md:justify-start order-2 md:order-1"
          >
            <div className="relative w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-stone-500 to-stone-700 dark:from-stone-600 dark:to-stone-800 p-1 shadow-lg">
                <div className="w-full h-full rounded-full bg-white dark:bg-stone-900 p-1">
                  <div className="w-full h-full rounded-full bg-stone-50 dark:bg-stone-800 flex items-center justify-center overflow-hidden">
                    <Image
                      src="/images/portrait.jpg"
                      alt="Portrait"
                      width={320}
                      height={320}
                      className="w-full h-full object-cover rounded-full"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = 'none';
                        const parent = target.parentElement;
                        if (parent) {
                          parent.innerHTML = '<div class="w-full h-full flex items-center justify-center text-stone-700 dark:text-stone-300 text-4xl sm:text-6xl font-bold">MW</div>';
                        }
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="text-base sm:text-lg text-black dark:text-white leading-relaxed order-1 md:order-2 px-4 sm:px-0"
          >
            <p>{t('description')}</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}