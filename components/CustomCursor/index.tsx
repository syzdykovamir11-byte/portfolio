'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

export default function CustomCursor({ className }: { className?: string }) {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const observerRef = useRef<MutationObserver | null>(null);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const addListeners = (targets: NodeListOf<Element>) => {
      targets.forEach((el) => {
        el.addEventListener('mouseenter', () => setIsHovering(true));
        el.addEventListener('mouseleave', () => setIsHovering(false));
      });
    };

    const interactables = document.querySelectorAll('a, button, [data-cursor="hover"]');
    addListeners(interactables);

    observerRef.current = new MutationObserver(() => {
      const fresh = document.querySelectorAll('a, button, [data-cursor="hover"]');
      addListeners(fresh);
    });
    observerRef.current.observe(document.body, { childList: true, subtree: true });

    window.addEventListener('mousemove', handleMove);
    document.addEventListener('mouseleave', () => setIsVisible(false));
    document.addEventListener('mouseenter', () => setIsVisible(true));

    return () => {
      window.removeEventListener('mousemove', handleMove);
      observerRef.current?.disconnect();
    };
  }, [isVisible]);

  return (
    <div className={`${className ?? ''} pointer-events-none`} aria-hidden="true">
      {/* Dot */}
      <motion.div
        className="fixed top-0 left-0 z-[9999] mix-blend-difference"
        animate={{ x: position.x - 4, y: position.y - 4, opacity: isVisible ? 1 : 0 }}
        transition={{ type: 'spring', stiffness: 800, damping: 35, mass: 0.3 }}
      >
        <div className="w-2 h-2 rounded-full bg-[var(--accent)]" />
      </motion.div>

      {/* Ring */}
      <motion.div
        className="fixed top-0 left-0 z-[9998] rounded-full border border-[var(--accent)]"
        animate={{
          x: position.x - (isHovering ? 28 : 18),
          y: position.y - (isHovering ? 28 : 18),
          width: isHovering ? 56 : 36,
          height: isHovering ? 56 : 36,
          opacity: isVisible ? (isHovering ? 0.8 : 0.5) : 0,
        }}
        transition={{ type: 'spring', stiffness: 180, damping: 22, mass: 0.6 }}
      />
    </div>
  );
}
