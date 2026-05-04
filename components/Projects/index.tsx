'use client';

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const projects = [
  {
    id: 1,
    title: 'Nexus Banking',
    category: 'Mobile App',
    year: '2025',
    accent: '#00ff88',
    emoji: '🏦',
    description: 'Next-gen banking with biometric auth and real-time financial insights.',
  },
  {
    id: 2,
    title: 'Orbit Dashboard',
    category: 'Web App',
    year: '2025',
    accent: '#7c3aed',
    emoji: '🛸',
    description: 'Enterprise data visualization platform for analytics and reporting teams.',
  },
  {
    id: 3,
    title: 'Flora Market',
    category: 'E-commerce',
    year: '2024',
    accent: '#f59e0b',
    emoji: '🌿',
    description: 'Sustainable marketplace with AR try-on and carbon footprint tracking.',
  },
  {
    id: 4,
    title: 'Pulse Health',
    category: 'Healthcare',
    year: '2024',
    accent: '#ec4899',
    emoji: '💊',
    description: 'Patient-first health monitoring app with compassionate, accessible UX.',
  },
  {
    id: 5,
    title: 'Solace AI',
    category: 'SaaS',
    year: '2024',
    accent: '#06b6d4',
    emoji: '🤖',
    description: 'AI writing assistant built around a human-centered conversational UI.',
  },
  {
    id: 6,
    title: 'Terrain Maps',
    category: 'Data Viz',
    year: '2023',
    accent: '#10b981',
    emoji: '🗺️',
    description: 'Interactive 3D terrain visualization tool for environmental researchers.',
  },
];

interface CardProps {
  project: (typeof projects)[0];
  index: number;
  isInView: boolean;
}

function ProjectCard({ project, index, isInView }: CardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.article
      className="relative overflow-hidden border"
      style={{ borderColor: 'var(--border)' }}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.09, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      data-cursor="hover"
      role="listitem"
    >
      {/* Animated color fill */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ background: project.accent }}
        animate={{ opacity: hovered ? 0.08 : 0 }}
        transition={{ duration: 0.4 }}
      />

      {/* Left accent bar */}
      <motion.div
        className="absolute left-0 top-0 bottom-0 w-0.5 origin-top"
        style={{ background: project.accent }}
        initial={{ scaleY: 0 }}
        animate={{ scaleY: hovered ? 1 : 0 }}
        transition={{ duration: 0.4 }}
      />

      <div className="relative p-7 min-h-[300px] flex flex-col justify-between">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <span
            className="text-xs font-mono tracking-[0.25em] font-bold"
            style={{ color: project.accent }}
          >
            {String(index + 1).padStart(2, '0')}
          </span>
          <motion.div
            className="w-9 h-9 rounded-full border flex items-center justify-center text-sm font-bold"
            style={{ borderColor: project.accent, color: project.accent }}
            animate={{
              rotate: hovered ? 45 : 0,
              scale: hovered ? 1.15 : 1,
              background: hovered ? project.accent : 'transparent',
              color: hovered ? 'var(--background)' : project.accent,
            }}
            transition={{ duration: 0.3 }}
          >
            →
          </motion.div>
        </div>

        {/* Emoji */}
        <motion.div
          className="text-5xl my-4 select-none"
          animate={{ scale: hovered ? 1.15 : 1, y: hovered ? -4 : 0 }}
          transition={{ duration: 0.35 }}
          aria-hidden="true"
        >
          {project.emoji}
        </motion.div>

        {/* Footer */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span
              className="text-xs font-mono tracking-wider"
              style={{ color: 'var(--text-muted)' }}
            >
              {project.category}
            </span>
            <span style={{ color: 'var(--border)' }}>·</span>
            <span
              className="text-xs font-mono"
              style={{ color: 'var(--text-muted)' }}
            >
              {project.year}
            </span>
          </div>
          <h3
            className="text-xl font-black transition-colors duration-300"
            style={{ color: hovered ? project.accent : 'var(--foreground)' }}
          >
            {project.title}
          </h3>
          <motion.p
            className="mt-2 text-sm leading-relaxed"
            style={{ color: 'var(--text-muted)' }}
            animate={{ opacity: hovered ? 1 : 0.55 }}
            transition={{ duration: 0.3 }}
          >
            {project.description}
          </motion.p>
        </div>
      </div>
    </motion.article>
  );
}

interface ProjectsProps {
  className?: string;
}

export default function Projects({ className }: ProjectsProps) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="projects"
      ref={ref}
      className={`py-32 ${className ?? ''}`}
      aria-label="Projects section"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex items-end justify-between mb-16">
          <div>
            <motion.span
              className="text-xs font-mono tracking-[0.3em] uppercase"
              style={{ color: 'var(--accent)' }}
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
            >
              Selected Work
            </motion.span>
            <motion.h2
              className="mt-4 font-black leading-tight"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1, duration: 0.7 }}
            >
              Projects that
              <br />
              <span style={{ color: 'var(--accent)' }}>matter.</span>
            </motion.h2>
          </div>

          <motion.a
            href="#contact"
            className="hidden md:block text-sm font-mono underline underline-offset-4 transition-colors"
            style={{ color: 'var(--text-muted)' }}
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
            whileHover={{ color: 'var(--accent)' }}
          >
            Commission a project →
          </motion.a>
        </div>

        {/* Grid — gap-px creates hairline borders between cards */}
        <div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px"
          style={{ background: 'var(--border)' }}
          role="list"
          aria-label="Project list"
        >
          {projects.map((project, i) => (
            <div key={project.id} style={{ background: 'var(--background)' }}>
              <ProjectCard project={project} index={i} isInView={isInView} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
