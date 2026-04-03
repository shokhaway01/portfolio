'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ExternalLink, GitBranch } from 'lucide-react';
import type { Project } from '@/config/projects';
import type { Locale } from '@/lib/i18n/config';

interface ProjectCardProps {
  project: Project;
  locale: Locale;
}

export function ProjectCard({ project, locale }: ProjectCardProps) {
  return (
    <motion.div
      className="glass-card group overflow-hidden"
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3 }}
    >
      <div className="relative h-48 md:h-56 bg-[var(--bg-tertiary)] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent-primary)]/20 to-[var(--accent-secondary)]/20 flex items-center justify-center">
          <span className="text-4xl font-bold gradient-text">
            {project.title[locale].charAt(0)}
          </span>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-primary)] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold mb-2 group-hover:text-[var(--accent-primary)] transition-colors">
          {project.title[locale]}
        </h3>
        <p className="text-[var(--text-secondary)] text-sm mb-4 line-clamp-2">
          {project.description[locale]}
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 text-xs rounded-full bg-[var(--bg-tertiary)] text-[var(--text-secondary)]"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex gap-4">
          {project.liveUrl && (
            <motion.a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-sm text-[var(--accent-primary)] hover:underline"
              whileHover={{ x: 3 }}
            >
              <ExternalLink size={14} />
              Live
            </motion.a>
          )}
          {project.githubUrl && (
            <motion.a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              whileHover={{ x: 3 }}
            >
              <GitBranch size={14} />
              Code
            </motion.a>
          )}
        </div>
      </div>
    </motion.div>
  );
}