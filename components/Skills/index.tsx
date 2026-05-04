'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const skillGroups = [
  {
    label: 'Design',
    icon: '✦',
    skills: [
      { name: 'UI Design', level: 95 },
      { name: 'UX Research', level: 88 },
      { name: 'Prototyping', level: 92 },
      { name: 'Motion Design', level: 82 },
    ],
  },
  {
    label: 'Development',
    icon: '⌨',
    skills: [
      { name: 'React / Next.js', level: 85 },
      { name: 'TypeScript', level: 78 },
      { name: 'Framer Motion', level: 90 },
      { name: 'CSS / Tailwind', level: 93 },
    ],
  },
  {
    label: 'Tools',
    icon: '◈',
    skills: [
      { name: 'Figma', level: 97 },
      { name: 'Adobe Suite', level: 85 },
      { name: 'Framer', level: 82 },
      { name: 'Principle', level: 75 },
    ],
  },
];

interface SkillBarProps {
  name: string;
  level: number;
  index: number;
  groupIndex: number;
  isInView: boolean;
}

function SkillBar({ name, level, index, groupIndex, isInView }: SkillBarProps) {
  return (
    <div className="mb-7">
      <div className="flex justify-between items-baseline mb-2.5">
        <span className="text-sm font-medium" style={{ color: 'var(--foreground)' }}>
          {name}
        </span>
        <motion.span
          className="text-xs font-mono font-bold tabular-nums"
          style={{ color: 'var(--accent)' }}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3 + groupIndex * 0.15 + index * 0.08 + 0.6 }}
        >
          {level}%
        </motion.span>
      </div>
      <div className="h-px relative" style={{ background: 'var(--border)' }}>
        <motion.div
          className="absolute inset-y-0 left-0 h-full"
          style={{ background: 'var(--accent)' }}
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : { width: 0 }}
          transition={{
            delay: 0.3 + groupIndex * 0.15 + index * 0.08,
            duration: 1.1,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {/* Glowing tip */}
          <span
            className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full"
            style={{ background: 'var(--accent)', boxShadow: '0 0 6px var(--accent)' }}
          />
        </motion.div>
      </div>
    </div>
  );
}

interface SkillsProps {
  className?: string;
}

export default function Skills({ className }: SkillsProps) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="skills"
      ref={ref}
      className={`py-32 ${className ?? ''}`}
      style={{ background: 'var(--surface)' }}
      aria-label="Skills section"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
          <div>
            <motion.span
              className="text-xs font-mono tracking-[0.3em] uppercase"
              style={{ color: 'var(--accent)' }}
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
            >
              Expertise
            </motion.span>
            <motion.h2
              className="mt-4 font-black leading-tight"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1, duration: 0.7 }}
            >
              Craft &amp;{' '}
              <span style={{ color: 'var(--accent)' }}>mastery.</span>
            </motion.h2>
          </div>

          <motion.p
            className="max-w-xs text-sm leading-relaxed md:text-right"
            style={{ color: 'var(--text-muted)' }}
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
          >
            Continuously learning. Always pushing the boundaries of what interfaces can be.
          </motion.p>
        </div>

        {/* Skill groups */}
        <div className="grid md:grid-cols-3 gap-12 lg:gap-20">
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.label}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: gi * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Group header */}
              <div className="flex items-center gap-3 mb-10">
                <span className="text-lg" style={{ color: 'var(--accent)' }} aria-hidden="true">
                  {group.icon}
                </span>
                <span
                  className="text-xs font-mono tracking-[0.25em] uppercase font-bold"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {group.label}
                </span>
              </div>

              {group.skills.map((skill, si) => (
                <SkillBar
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  index={si}
                  groupIndex={gi}
                  isInView={isInView}
                />
              ))}
            </motion.div>
          ))}
        </div>

        {/* Stats strip */}
        <motion.div
          className="mt-24 pt-12 border-t grid grid-cols-3 gap-6 text-center"
          style={{ borderColor: 'var(--border)' }}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.9, duration: 0.7 }}
        >
          {[
            { number: '50+', label: 'Projects Delivered' },
            { number: '30+', label: 'Happy Clients' },
            { number: '5+', label: 'Years of Craft' },
          ].map((stat) => (
            <div key={stat.label} className="group">
              <motion.div
                className="font-black leading-none"
                style={{
                  fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                  color: 'var(--accent)',
                }}
                whileHover={{ scale: 1.08 }}
              >
                {stat.number}
              </motion.div>
              <div
                className="text-xs font-mono tracking-widest uppercase mt-3"
                style={{ color: 'var(--text-muted)' }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
