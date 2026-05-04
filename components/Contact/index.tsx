'use client';

import { useRef, useState, FormEvent } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

const socials = [
  { name: 'Dribbble', href: '#', symbol: '⬡' },
  { name: 'GitHub', href: '#', symbol: '⌨' },
  { name: 'LinkedIn', href: '#', symbol: '▣' },
  { name: 'Twitter', href: '#', symbol: '◆' },
];

interface InputFieldProps {
  id: string;
  label: string;
  type?: string;
  placeholder: string;
  required?: boolean;
  focused: string | null;
  onFocus: () => void;
  onBlur: () => void;
}

function InputField({ id, label, type = 'text', placeholder, required, focused, onFocus, onBlur }: InputFieldProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-[10px] font-mono tracking-[0.3em] uppercase mb-2.5"
        style={{ color: 'var(--text-muted)' }}
      >
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        placeholder={placeholder}
        required={required}
        onFocus={onFocus}
        onBlur={onBlur}
        className="w-full bg-transparent px-4 py-4 text-sm transition-colors duration-200 focus:outline-none"
        style={{
          border: `1px solid ${focused === id ? 'var(--accent)' : 'var(--border)'}`,
          color: 'var(--foreground)',
        }}
      />
    </div>
  );
}

interface ContactProps {
  className?: string;
}

export default function Contact({ className }: ContactProps) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [focused, setFocused] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 4000);
    }, 1200);
  };

  return (
    <section
      id="contact"
      ref={ref}
      className={`py-32 ${className ?? ''}`}
      aria-label="Contact section"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 lg:gap-28">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.span
              className="text-[10px] font-mono tracking-[0.3em] uppercase"
              style={{ color: 'var(--accent)' }}
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
            >
              Get in touch
            </motion.span>

            <h2
              className="mt-4 font-black leading-[1.0]"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}
            >
              Let&apos;s build
              <br />
              something
              <br />
              <span style={{ color: 'var(--accent)' }}>great.</span>
            </h2>

            <p className="mt-8 leading-relaxed max-w-sm text-sm" style={{ color: 'var(--text-muted)' }}>
              Open for freelance projects, full-time roles, and creative collaborations.
              Drop me a message — I respond within 24 hours.
            </p>

            {/* Email */}
            <motion.div
              className="mt-10 p-6 border"
              style={{ borderColor: 'var(--border)' }}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 }}
              whileHover={{ borderColor: 'var(--accent)' }}
            >
              <div
                className="text-[10px] font-mono tracking-[0.25em] uppercase mb-2"
                style={{ color: 'var(--text-muted)' }}
              >
                Direct email
              </div>
              <a
                href="mailto:syzdykovamir11@gmail.com"
                className="text-base font-medium transition-colors"
                style={{ color: 'var(--foreground)' }}
                onMouseEnter={(e) => { (e.target as HTMLElement).style.color = 'var(--accent)'; }}
                onMouseLeave={(e) => { (e.target as HTMLElement).style.color = 'var(--foreground)'; }}
              >
                syzdykovamir11@gmail.com
              </a>
            </motion.div>

            {/* Socials */}
            <div className="mt-10">
              <div
                className="text-[10px] font-mono tracking-[0.3em] uppercase mb-5"
                style={{ color: 'var(--text-muted)' }}
              >
                Find me on
              </div>
              <div className="flex flex-wrap gap-3">
                {socials.map((social, i) => (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-3 border text-sm transition-colors"
                    style={{ borderColor: 'var(--border)', color: 'var(--text-muted)' }}
                    initial={{ opacity: 0, y: 16 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.5 + i * 0.07 }}
                    whileHover={{
                      borderColor: 'var(--accent)',
                      color: 'var(--accent)',
                      y: -3,
                    }}
                  >
                    <span aria-hidden="true">{social.symbol}</span>
                    <span>{social.name}</span>
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              <InputField
                id="name"
                label="Your Name"
                placeholder="Alex Johnson"
                required
                focused={focused}
                onFocus={() => setFocused('name')}
                onBlur={() => setFocused(null)}
              />
              <InputField
                id="email"
                label="Email Address"
                type="email"
                placeholder="alex@company.com"
                required
                focused={focused}
                onFocus={() => setFocused('email')}
                onBlur={() => setFocused(null)}
              />
              <InputField
                id="subject"
                label="Subject"
                placeholder="Project enquiry"
                focused={focused}
                onFocus={() => setFocused('subject')}
                onBlur={() => setFocused(null)}
              />

              <div>
                <label
                  htmlFor="message"
                  className="block text-[10px] font-mono tracking-[0.3em] uppercase mb-2.5"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Tell me about your project, timeline, and goals..."
                  required
                  rows={5}
                  onFocus={() => setFocused('message')}
                  onBlur={() => setFocused(null)}
                  className="w-full bg-transparent px-4 py-4 text-sm resize-none transition-colors duration-200 focus:outline-none"
                  style={{
                    border: `1px solid ${focused === 'message' ? 'var(--accent)' : 'var(--border)'}`,
                    color: 'var(--foreground)',
                  }}
                />
              </div>

              <motion.button
                type="submit"
                className="relative w-full py-4 font-bold text-sm tracking-widest uppercase overflow-hidden"
                style={{ background: 'var(--accent)', color: 'var(--background)' }}
                whileTap={{ scale: 0.98 }}
                whileHover={{ scale: 1.01 }}
                disabled={loading || submitted}
              >
                <AnimatePresence mode="wait">
                  {loading ? (
                    <motion.span
                      key="loading"
                      className="flex items-center justify-center gap-3"
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -16 }}
                      transition={{ duration: 0.25 }}
                    >
                      <motion.span
                        className="w-4 h-4 border-2 rounded-full inline-block"
                        style={{ borderColor: 'var(--background)', borderTopColor: 'transparent' }}
                        animate={{ rotate: 360 }}
                        transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                      />
                      Sending...
                    </motion.span>
                  ) : submitted ? (
                    <motion.span
                      key="sent"
                      className="flex items-center justify-center gap-2"
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -16 }}
                      transition={{ duration: 0.25 }}
                    >
                      ✓ Message Sent!
                    </motion.span>
                  ) : (
                    <motion.span
                      key="idle"
                      className="flex items-center justify-center gap-2"
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -16 }}
                      transition={{ duration: 0.25 }}
                    >
                      Send Message →
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
