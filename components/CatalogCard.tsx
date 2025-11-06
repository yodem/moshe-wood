'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import Image from 'next/image';

interface CatalogCardProps {
  product: {
    id: number;
    image: string;
  };
  nameKey: string;
  descriptionKey: string;
  image: string;
}

export default function CatalogCard({ product, nameKey, descriptionKey, image }: CatalogCardProps) {
  const t = useTranslations();

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.2 }}
      className="bg-white dark:bg-stone-900 rounded-lg sm:rounded-xl shadow-lg dark:shadow-stone-900/50 hover:shadow-2xl dark:hover:shadow-stone-800/50 overflow-hidden transition-shadow duration-300 border border-stone-200 dark:border-stone-800"
    >
      <div className="relative h-48 sm:h-56 md:h-64 w-full bg-gradient-to-br from-stone-300 to-stone-500 dark:from-stone-800 dark:to-stone-700 overflow-hidden">
        <Image
          src={image}
          alt={t(nameKey)}
          fill
          className="object-cover"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.style.display = 'none';
            const parent = target.parentElement;
            if (parent) {
              parent.innerHTML = '<div class="w-full h-full flex items-center justify-center text-stone-700 dark:text-stone-300 text-3xl sm:text-4xl font-bold">📦</div>';
            }
          }}
        />
      </div>
      <div className="p-4 sm:p-6 bg-white dark:bg-stone-900">
        <h3 className="text-lg sm:text-xl font-bold text-black dark:text-white mb-2">
          {t(nameKey)}
        </h3>
        <p className="text-sm sm:text-base text-black dark:text-white">
          {t(descriptionKey)}
        </p>
      </div>
    </motion.div>
  );
}