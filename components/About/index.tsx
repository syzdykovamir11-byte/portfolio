'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const tools = [
  'Figma', 'Adobe XD', 'Principle', 'Framer',
  'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion',
  'User Research', 'Design Systems', 'Prototyping', 'Motion Design',
];

interface AboutProps {
  className?: string;
}

export default function About({ className }: AboutProps) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-120px' });

  return (
    <section
      id="about"
      ref={ref}
      className={`py-32 ${className ?? ''}`}
      aria-label="About section"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Visual side */}
          <motion.div
            className="relative order-2 md:order-1"
            initial={{ opacity: 0, x: -60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative max-w-[380px] mx-auto">
              {/* Offset border (brutalist) */}
              <div
                className="absolute inset-0 translate-x-5 translate-y-5 border-2"
                style={{ borderColor: 'var(--accent)' }}
              />
              {/* Photo area */}
              <div
                className="relative aspect-[4/5] overflow-hidden"
                style={{ background: 'var(--surface)' }}
              >
                {/* Placeholder visual */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-[7rem] select-none" aria-hidden="true">🎨</span>
                </div>
                {/* Gradient overlay */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-1/2"
                  style={{
                    background: 'linear-gradient(to top, var(--background) 0%, transparent 100%)',
                    opacity: 0.6,
                  }}
                />
                {/* Name tag at bottom */}
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="text-lg font-black" style={{ color: 'var(--foreground)' }}>
                    Amir Hamidov
                  </div>
                  <div className="text-xs font-mono tracking-widest uppercase mt-1" style={{ color: 'var(--accent)' }}>
                    UI/UX Designer
                  </div>
                </div>
              </div>

              {/* Floating badge */}
              <motion.div
                className="absolute -right-8 top-8 p-5 text-center"
                style={{ background: 'var(--accent)', color: 'var(--background)' }}
                initial={{ opacity: 0, scale: 0.7, rotate: -5 }}
                animate={isInView ? { opacity: 1, scale: 1, rotate: 0 } : {}}
                transition={{ delay: 0.5, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="text-3xl font-black leading-none">5+</div>
                <div className="text-[10px] font-black uppercase tracking-widest mt-1">Years</div>
              </motion.div>
            </div>
          </motion.div>

          {/* Text side */}
          <motion.div
            className="order-1 md:order-2"
            initial={{ opacity: 0, x: 60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          >
            <motion.span
              className="text-xs font-mono tracking-[0.3em] uppercase"
              style={{ color: 'var(--accent)' }}
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.25 }}
            >
              About Me
            </motion.span>

            <h2
              className="mt-4 font-black leading-tight"
              style={{ fontSize: 'clamp(2rem, 4.5vw, 3.5rem)' }}
            >
              Designing with{' '}
              <span style={{ color: 'var(--accent)' }}>intention.</span>
            </h2>

            <p className="mt-6 leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              I&apos;m a UI/UX designer passionate about creating digital experiences that are
              both visually striking and deeply functional. My work lives at the intersection
              of aesthetics and usability.
            </p>
            <p className="mt-4 leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              With a background spanning visual design and front-end development, I bridge
              the gap between concept and implementation — turning complex ideas into
              pixel-perfect, accessible interfaces that delight users.
            </p>

            {/* Tools grid */}
            <div className="mt-10">
              <div
                className="text-[10px] font-mono tracking-[0.3em] uppercase mb-4"
                style={{ color: 'var(--text-muted)' }}
              >
                Tools &amp; Skills
              </div>
              <div className="flex flex-wrap gap-2">
                {tools.map((tool, i) => (
                  <motion.span
                    key={tool}
                    className="px-3 py-2 text-sm border transition-colors"
                    style={{
                      borderColor: 'var(--border)',
                      color: 'var(--foreground)',
                    }}
                    initial={{ opacity: 0, y: 12 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.4 + i * 0.04, duration: 0.4 }}
                    whileHover={{ borderColor: 'var(--accent)', color: 'var(--accent)', scale: 1.04 }}
                    data-cursor="hover"
                  >
                    {tool}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* CTA */}
            <motion.a
              href="#contact"
              className="inline-flex items-center gap-3 mt-10 text-sm font-bold tracking-widest uppercase"
              style={{ color: 'var(--accent)' }}
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.9 }}
              whileHover={{ gap: '1rem' }}
            >
              <span>Get in touch</span>
              <motion.span
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                →
              </motion.span>
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
