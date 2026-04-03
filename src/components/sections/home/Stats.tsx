'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { stats } from '@/config/content';
import type { Locale } from '@/lib/i18n/config';

interface StatsProps {
  locale: Locale;
}

export function Stats({ locale }: StatsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const statItems = [
    { value: stats.experience.value + stats.experience.suffix, label: stats.experience.label[locale] },
    { value: stats.projects.value + stats.projects.suffix, label: stats.projects.label[locale] },
    { value: stats.technologies.value + stats.technologies.suffix, label: stats.technologies.label[locale] },
  ];

  return (
    <section ref={containerRef} className='py-20 bg-[var(--bg-secondary)]'>
      <div className='max-w-7xl mx-auto px-6'>
        <div className='grid grid-cols-3 gap-8'>
          {statItems.map((stat, i) => (
            <motion.div
              key={i}
              className='text-center'
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
            >
              <div className='text-4xl md:text-5xl font-bold gradient-text mb-2'>
                {stat.value}
              </div>
              <div className='text-[var(--text-secondary)] text-sm'>
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}