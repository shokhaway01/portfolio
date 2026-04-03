'use client';

import { personalInfo } from '@/config/content';
import { Download, Mail, MapPin, Phone } from 'lucide-react';
import { useLocale } from '@/lib/useLocale';

const skills = [
  { name: 'React / Next.js', level: 95 },
  { name: 'TypeScript', level: 90 },
  { name: 'Tailwind CSS', level: 95 },
  { name: 'GSAP / Animation', level: 85 },
  { name: 'Three.js / R3F', level: 75 },
  { name: 'Git / CI/CD', level: 85 },
];

const experience = [
  {
    company: 'PBC Lemon',
    position: 'Frontend Developer',
    period: '2022 - Present',
    description: 'Development of business web applications using React, Next.js, and modern technologies.',
  },
  {
    company: 'Freelance',
    position: 'Frontend Developer',
    period: '2020 - 2022',
    description: 'Created websites and web applications for various clients.',
  },
];

const education = [
  {
    school: 'Tashkent University of Information Technologies',
    degree: 'Bachelor of Computer Science',
    period: '2018 - 2022',
  },
];

export default function CVPage() {
  const locale = useLocale();

  return (
    <section className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold">
            My <span className="gradient-text">CV</span>
          </h1>
          {personalInfo.resumeUrl && (
            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="primary-button flex items-center gap-2"
            >
              <Download size={18} />
              Download PDF
            </a>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-6">Experience</h2>
              <div className="space-y-6">
                {experience.map((exp, i) => (
                  <div key={i} className="glass-card p-6">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="text-xl font-semibold">{exp.position}</h3>
                        <p className="text-[var(--accent-primary)]">{exp.company}</p>
                      </div>
                      <span className="text-[var(--text-muted)]">{exp.period}</span>
                    </div>
                    <p className="text-[var(--text-secondary)]">{exp.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-6">Education</h2>
              <div className="space-y-6">
                {education.map((edu, i) => (
                  <div key={i} className="glass-card p-6">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="text-xl font-semibold">{edu.school}</h3>
                        <p className="text-[var(--accent-primary)]">{edu.degree}</p>
                      </div>
                      <span className="text-[var(--text-muted)]">{edu.period}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div>
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-6">Skills</h2>
              <div className="space-y-4">
                {skills.map((skill, i) => (
                  <div key={i}>
                    <div className="flex justify-between mb-2">
                      <span>{skill.name}</span>
                      <span className="text-[var(--text-muted)]">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-[var(--bg-tertiary)] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)]"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-6">Contact</h2>
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-[var(--text-secondary)]">
                  <Mail size={18} className="text-[var(--accent-primary)]" />
                  <span>{personalInfo.email}</span>
                </div>
                <div className="flex items-center gap-3 text-[var(--text-secondary)]">
                  <MapPin size={18} className="text-[var(--accent-primary)]" />
                  <span>{personalInfo.location[locale]}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
