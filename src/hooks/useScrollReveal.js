import { useEffect, useRef } from 'react';

/**
 * useScrollReveal — attaches IntersectionObserver to add 'visible' class
 * to elements with 'reveal' or 'reveal-left' class names.
 */
export function useScrollReveal(deps = []) {
  const observerRef = useRef(null);

  useEffect(() => {
    const targets = document.querySelectorAll('.reveal, .reveal-left');

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observerRef.current?.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -20px 0px' }
    );

    targets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        el.classList.add('visible');
      } else {
        observerRef.current?.observe(el);
      }
    });

    return () => observerRef.current?.disconnect();
  }, deps); // eslint-disable-line react-hooks/exhaustive-deps
}
