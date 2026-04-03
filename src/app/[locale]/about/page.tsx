'use client';

import { motion } from 'framer-motion';
import { personalInfo, stats } from '@/config/content';
import { Link2, Mail, MapPin, ExternalLink } from 'lucide-react';
import { useLocale } from '@/lib/useLocale';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } }
};

export default function AboutPage() {
  const locale = useLocale();
  
  return (
    <section className="min-h-screen py-20">
      <motion.div 
        className="max-w-7xl mx-auto px-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div variants={itemVariants}>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="gradient-text">About</span> Me
            </h1>
            <p className="text-[var(--text-secondary)] text-lg mb-8 leading-relaxed">
              {personalInfo.bio[locale]}
            </p>
            
            <div className="flex gap-4 mb-8">
              <motion.a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-[var(--glass-bg)] border border-[var(--glass-border)] hover:border-[var(--accent-primary)] transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link2 size={20} />
              </motion.a>
              <motion.a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-[var(--glass-bg)] border border-[var(--glass-border)] hover:border-[var(--accent-primary)] transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <ExternalLink size={20} />
              </motion.a>
              <motion.a
                href={personalInfo.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-[var(--glass-bg)] border border-[var(--glass-border)] hover:border-[var(--accent-primary)] transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <ExternalLink size={20} />
              </motion.a>
              <motion.a
                href={`mailto:${personalInfo.email}`}
                className="p-3 rounded-full bg-[var(--glass-bg)] border border-[var(--glass-border)] hover:border-[var(--accent-primary)] transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Mail size={20} />
              </motion.a>
            </div>

            <div className="flex flex-col gap-4 text-[var(--text-secondary)]">
              <div className="flex items-center gap-3">
                <MapPin size={18} className="text-[var(--accent-primary)]" />
                <span>{personalInfo.location[locale]}</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={18} className="text-[var(--accent-primary)]" />
                <span>{personalInfo.email}</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="flex items-center justify-center"
            variants={itemVariants}
          >
            <motion.div 
              className="w-80 h-80 rounded-full bg-[var(--bg-tertiary)] border-2 border-[var(--glass-border)] flex items-center justify-center overflow-hidden"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <span className="text-2xl md:text-3xl font-bold gradient-text">shokhaway.dev</span>
            </motion.div>
          </motion.div>
        </div>

        <motion.div 
          className="grid grid-cols-3 gap-8 mt-20"
          variants={itemVariants}
        >
          <div className="text-center p-6 glass-card">
            <div className="text-4xl font-bold gradient-text mb-2">
              {stats.experience.value}{stats.experience.suffix}
            </div>
            <div className="text-[var(--text-secondary)]">
              {stats.experience.label[locale]}
            </div>
          </div>
          <div className="text-center p-6 glass-card">
            <div className="text-4xl font-bold gradient-text mb-2">
              {stats.projects.value}{stats.projects.suffix}
            </div>
            <div className="text-[var(--text-secondary)]">
              {stats.projects.label[locale]}
            </div>
          </div>
          <div className="text-center p-6 glass-card">
            <div className="text-4xl font-bold gradient-text mb-2">
              {stats.technologies.value}{stats.technologies.suffix}
            </div>
            <div className="text-[var(--text-secondary)]">
              {stats.technologies.label[locale]}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
