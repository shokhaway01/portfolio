'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Link2, Mail, ExternalLink } from 'lucide-react';
import { personalInfo } from '@/config/content';
import type { Locale } from '@/lib/i18n/config';

interface FooterProps {
  locale: Locale;
}

export function Footer({ locale }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <motion.footer 
      className="bg-[var(--bg-secondary)] border-t border-[var(--glass-border)] py-12"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div variants={itemVariants}>
            <Link href={`/${locale}`} className="text-2xl font-bold gradient-text">
              shokhaway.dev
            </Link>
            <p className="mt-4 text-[var(--text-secondary)]">
              {personalInfo.subtitle[locale]}
            </p>
          </motion.div>

          <motion.div variants={itemVariants}>
            <h4 className="font-semibold mb-4">Links</h4>
            <div className="flex flex-col gap-2">
              <Link href={`/${locale}/about`} className="text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors">
                About
              </Link>
              <Link href={`/${locale}/portfolio`} className="text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors">
                Portfolio
              </Link>
              <Link href={`/${locale}/cv`} className="text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors">
                CV
              </Link>
              <Link href={`/${locale}/contact`} className="text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors">
                Contact
              </Link>
            </div>
          </motion.div>

          <motion.div variants={itemVariants}>
            <h4 className="font-semibold mb-4">Connect</h4>
            <div className="flex gap-4">
              {[
                { href: personalInfo.github, icon: Link2 },
                { href: personalInfo.linkedin, icon: ExternalLink },
                { href: personalInfo.telegram, icon: Mail },
              ].map((item, i) => (
                <motion.a
                  key={i}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors"
                  whileHover={{ scale: 1.2, y: -2 }}
                >
                  <item.icon size={20} />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </motion.div>

        <div className="mt-12 pt-8 border-t border-[var(--glass-border)] text-center text-[var(--text-muted)]">
          <p>© {currentYear} shokhaway.dev. All rights reserved.</p>
        </div>
      </div>
    </motion.footer>
  );
}