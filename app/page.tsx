import ThemeProvider from '@/components/ThemeProvider';
import CustomCursor from '@/components/CustomCursor';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Projects from '@/components/Projects';
import Skills from '@/components/Skills';
import Contact from '@/components/Contact';

export default function Home() {
  return (
    <ThemeProvider>
      <CustomCursor className="hidden md:block" />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <footer
        className="py-8 border-t"
        style={{ borderColor: 'var(--border)' }}
        role="contentinfo"
      >
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="text-sm" style={{ color: 'var(--text-muted)' }}>
            © 2026 Amir Hamidov. All rights reserved.
          </span>
          <span
            className="text-xs font-mono tracking-widest uppercase"
            style={{ color: 'var(--text-muted)' }}
          >
            Designed &amp; Built with Next.js
          </span>
        </div>
      </footer>
    </ThemeProvider>
  );
}
