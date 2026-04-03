'use client';

import { useRef, lazy, Suspense } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowDown, Loader2 } from 'lucide-react';
import { personalInfo } from '@/config/content';
import type { Locale } from '@/lib/i18n/config';

const HeroScene = lazy(() => import('@/components/three/HeroScene').then(mod => ({ default: mod.HeroScene })));

interface HeroProps {
  locale: Locale;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05, delayChildren: 0.3 }
  }
};

const itemVariants = {
  hidden: { y: 50, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.8, ease: "easeOut" as const }
  }
};

const titleVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.03, delayChildren: 0.5 }
  }
};

const charVariants = {
  hidden: { y: 100, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.8, ease: "easeOut" as const }
  }
};

function SceneLoader() {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-[var(--bg-primary)]">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
      >
        <Loader2 className="w-8 h-8 text-[var(--accent-primary)]" />
      </motion.div>
    </div>
  );
}

export function Hero({ locale }: HeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const titleChars = personalInfo.name[locale].split('');

  const ctaProjects = locale === 'uz' ? 'Loyihalarni korish' : locale === 'ru' ? 'Смотреть проекты' : 'View Projects';
  const ctaContact = locale === 'uz' ? 'Boglanish' : locale === 'ru' ? 'Связаться' : 'Get in Touch';

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <Suspense fallback={<SceneLoader />}>
        <HeroScene />
      </Suspense>
      
      <motion.div 
        className="relative z-10 text-center px-6 max-w-4xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.p 
          variants={itemVariants}
          className="text-[var(--accent-primary)] font-mono text-sm mb-4 tracking-widest uppercase"
        >
          {personalInfo.title[locale]}
        </motion.p>
        
        <motion.h1 
          variants={titleVariants}
          className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
        >
          {titleChars.map((char, i) => (
            <motion.span 
              key={i} 
              variants={charVariants}
              className="inline-block gradient-text"
            >
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          ))}
        </motion.h1>
        
        <motion.p 
          variants={itemVariants}
          className="text-xl md:text-2xl text-[var(--text-secondary)] mb-12 max-w-2xl mx-auto"
        >
          {personalInfo.subtitle[locale]}
        </motion.p>
        
        <motion.div 
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link 
              href={`/${locale}/portfolio`}
              className="primary-button inline-flex items-center justify-center gap-2"
            >
              {ctaProjects}
            </Link>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link 
              href={`/${locale}/contact`}
              className="glow-button inline-flex items-center justify-center gap-2"
            >
              <span>{ctaContact}</span>
            </Link>
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ArrowDown className="text-[var(--text-muted)]" size={24} />
      </motion.div>
    </section>
  );
}