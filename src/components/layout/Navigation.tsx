'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { localeNames, type Locale } from '@/lib/i18n/config';

interface NavigationProps {
  locale: Locale;
}

const navLinks = [
  { href: '', label: 'Home' },
  { href: 'about', label: 'About' },
  { href: 'portfolio', label: 'Portfolio' },
  { href: 'cv', label: 'CV' },
  { href: 'contact', label: 'Contact' },
];

const menuVariants = {
  closed: { opacity: 0, height: 0 },
  open: { opacity: 1, height: 'auto', transition: { duration: 0.3 } }
};

const itemVariants = {
  closed: { opacity: 0, x: -20 },
  open: { opacity: 1, x: 0, transition: { duration: 0.3 } }
};

export function Navigation({ locale }: NavigationProps) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const switchLocale = (newLocale: Locale) => {
    const segments = pathname.split('/');
    segments[1] = newLocale;
    window.location.href = segments.join('/');
  };

  const getLinkHref = (href: string) => href ? `/${locale}/${href}` : `/${locale}`;

  return (
    <motion.nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[var(--bg-primary)]/80 backdrop-blur-lg border-b border-[var(--glass-border)]' : ''}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link 
              href={`/${locale}`} 
              className="text-xl font-bold gradient-text"
            >
              shokhaway.dev
            </Link>
          </motion.div>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <motion.div
                key={link.href}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  href={getLinkHref(link.href)}
                  className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[var(--accent-primary)] transition-all group-hover:w-full" />
                </Link>
              </motion.div>
            ))}

            <motion.div 
              className="flex items-center gap-2 border-l border-[var(--glass-border)] pl-4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              {(['uz', 'ru', 'en'] as Locale[]).map((loc) => (
                <motion.button
                  key={loc}
                  onClick={() => switchLocale(loc)}
                  className={`px-2 py-1 text-sm rounded transition-colors ${locale === loc ? 'text-[var(--accent-primary)] bg-[var(--glass-bg)]' : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)]'}`}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {loc.toUpperCase()}
                </motion.button>
              ))}
            </motion.div>
          </div>

          <motion.button 
            className="md:hidden text-[var(--text-primary)]"
            onClick={() => setIsOpen(!isOpen)}
            whileTap={{ scale: 0.9 }}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </motion.button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="md:hidden bg-[var(--bg-secondary)] border-t border-[var(--glass-border)]"
            initial="closed"
            animate="open"
            exit="closed"
            variants={menuVariants}
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  variants={itemVariants}
                  custom={i}
                >
                  <Link
                    href={getLinkHref(link.href)}
                    onClick={() => setIsOpen(false)}
                    className="text-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div 
                className="flex gap-2 pt-4 border-t border-[var(--glass-border)]"
                variants={itemVariants}
              >
                {(['uz', 'ru', 'en'] as Locale[]).map((loc) => (
                  <motion.button
                    key={loc}
                    onClick={() => switchLocale(loc)}
                    className={`px-3 py-2 text-sm rounded ${locale === loc ? 'text-[var(--accent-primary)] bg-[var(--glass-bg)]' : 'text-[var(--text-muted)]'}`}
                    whileTap={{ scale: 0.95 }}
                  >
                    {localeNames[loc]}
                  </motion.button>
                ))}
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}