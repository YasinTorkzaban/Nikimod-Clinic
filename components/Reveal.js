'use client';
import { useEffect, useRef } from 'react';

// fades + slides its content in the first time it scrolls into view
export default function Reveal({ children, className = '', delay = 0, style }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.classList.add('on');
        io.disconnect();
        // drop the stagger delay afterwards or hover effects feel laggy
        setTimeout(() => (el.style.transitionDelay = '0ms'), 900 + delay);
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [delay]);

  return (
    <div ref={ref} className={`rv ${className}`} style={{ transitionDelay: `${delay}ms`, ...style }}>
      {children}
    </div>
  );
}
