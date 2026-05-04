'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface HeroProps {
  className?: string;
}

export default function Hero({ className }: HeroProps) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '40%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.6], ['0%', '20%']);

  return (
    <section
      ref={ref}
      id="hero"
      className={`relative min-h-screen flex items-center overflow-hidden ${className ?? ''}`}
      aria-label="Hero section"
    >
      {/* Parallax background */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 pointer-events-none">
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              'linear-gradient(var(--foreground) 1px, transparent 1px), linear-gradient(90deg, var(--foreground) 1px, transparent 1px)',
            backgroundSize: '80px 80px',
          }}
        />
        {/* Glow orbs */}
        <div
          className="absolute top-1/4 right-1/4 w-[500px] h-[500px] rounded-full blur-[140px] opacity-[0.08]"
          style={{ background: 'var(--accent)' }}
        />
        <div
          className="absolute bottom-1/3 left-1/4 w-[350px] h-[350px] rounded-full blur-[100px] opacity-[0.05]"
          style={{ background: 'var(--accent)' }}
        />
        {/* Brutalist lines */}
        <div
          className="absolute top-0 left-[15%] w-px h-full opacity-[0.06]"
          style={{ background: 'var(--foreground)' }}
        />
        <div
          className="absolute top-0 right-[20%] w-px h-full opacity-[0.06]"
          style={{ background: 'var(--foreground)' }}
        />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ opacity: contentOpacity, y: contentY }}
        className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20 w-full"
      >
        <motion.span
          className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.3em] uppercase mb-8"
          style={{ color: 'var(--accent)' }}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <span className="inline-block w-2 h-2 rounded-full animate-pulse" style={{ background: 'var(--accent)' }} />
          Available for work
        </motion.span>

        <h1 className="leading-[0.88] tracking-tight" style={{ fontSize: 'clamp(4rem, 12vw, 9rem)' }}>
          <motion.span
            className="block font-black"
            style={{ color: 'var(--foreground)' }}
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            Amir
          </motion.span>
          <motion.span
            className="block font-black"
            style={{ color: 'var(--accent)' }}
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.52, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            Hamidov
          </motion.span>
        </h1>

        <motion.div
          className="mt-8 flex items-center gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.6 }}
        >
          <div className="h-px w-16" style={{ background: 'var(--accent)' }} />
          <p className="text-lg font-light tracking-wide" style={{ color: 'var(--text-muted)' }}>
            UI/UX Designer &amp; Creative Technologist
          </p>
        </motion.div>

        <motion.p
          className="mt-6 max-w-lg text-base leading-relaxed"
          style={{ color: 'var(--text-muted)' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          I craft digital experiences that blur the line between design and technology.
          Focused on creating interfaces that feel inevitable — intuitive, purposeful, alive.
        </motion.p>

        <motion.div
          className="mt-12 flex flex-col sm:flex-row gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
        >
          <motion.a
            href="#projects"
            className="relative overflow-hidden px-8 py-4 font-bold text-sm tracking-widest uppercase inline-flex items-center gap-2"
            style={{ background: 'var(--accent)', color: 'var(--background)' }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <motion.span
              className="absolute inset-0"
              style={{ background: 'var(--foreground)' }}
              initial={{ x: '-101%' }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            />
            <span className="relative z-10">View Work</span>
            <span className="relative z-10">→</span>
          </motion.a>

          <motion.a
            href="#contact"
            className="px-8 py-4 border font-bold text-sm tracking-widest uppercase inline-flex items-center justify-center transition-colors"
            style={{
              borderColor: 'var(--border)',
              color: 'var(--foreground)',
            }}
            whileHover={{ borderColor: 'var(--accent)', color: 'var(--accent)', scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Let&apos;s Talk
          </motion.a>
        </motion.div>

        {/* Stats row */}
        <motion.div
          className="mt-20 flex gap-12 border-t pt-10"
          style={{ borderColor: 'var(--border)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.6 }}
        >
          {[
            { number: '50+', label: 'Projects' },
            { number: '30+', label: 'Clients' },
            { number: '5+', label: 'Years' },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-3xl font-black" style={{ color: 'var(--accent)' }}>
                {stat.number}
              </div>
              <div className="text-xs font-mono tracking-[0.2em] uppercase mt-1" style={{ color: 'var(--text-muted)' }}>
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        aria-hidden="true"
      >
        <span className="text-[10px] font-mono tracking-[0.3em] uppercase" style={{ color: 'var(--text-muted)' }}>
          Scroll
        </span>
        <div className="w-px h-12 relative overflow-hidden" style={{ background: 'var(--border)' }}>
          <motion.div
            className="absolute top-0 w-full"
            style={{ background: 'var(--accent)', height: '40%' }}
            animate={{ y: ['-100%', '300%'] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
          />
        </div>
      </motion.div>
    </section>
  );
}
