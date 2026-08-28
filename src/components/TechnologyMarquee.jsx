import { useRef } from 'react';
import { marqueeItems } from '../data/marquee';

/**
 * TechIcon — renders the SVG icon for a technology item.
 * All SVG paths are sourced from Simple Icons (CC0 public domain).
 */
function TechIcon({ item }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={item.color}
      width="28"
      height="28"
      aria-hidden="true"
      className="marquee-tech-icon flex-shrink-0"
      role="img"
    >
      <path d={item.svg} />
    </svg>
  );
}

/**
 * TechnologyMarquee — Infinite horizontal scrolling marquee of tech logos.
 *
 * Uses CSS animation (no JS scroll) for performance.
 * Duplicates the item list to create a seamless infinite loop.
 * Respects prefers-reduced-motion.
 * Does NOT create horizontal page overflow (overflow: hidden on wrapper).
 */
export default function TechnologyMarquee() {
  const trackRef = useRef(null);

  return (
    <section
      aria-label="Technologies I work with"
      className="marquee-section"
    >
      {/* Fade edges */}
      <div className="marquee-fade-left" aria-hidden="true" />
      <div className="marquee-fade-right" aria-hidden="true" />

      {/* Scrolling track — contains TWO copies for seamless loop */}
      <div className="marquee-viewport" aria-hidden="true">
        <div className="marquee-track" ref={trackRef}>
          {/* First copy */}
          {marqueeItems.map((item) => (
            <div key={`a-${item.name}`} className="marquee-item">
              <TechIcon item={item} />
              <span className="marquee-item-label">{item.name}</span>
            </div>
          ))}
          {/* Duplicate copy for seamless infinite loop */}
          {marqueeItems.map((item) => (
            <div key={`b-${item.name}`} className="marquee-item" aria-hidden="true">
              <TechIcon item={item} />
              <span className="marquee-item-label">{item.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Screen-reader label */}
      <ul className="sr-only" aria-label="Technology list">
        {marqueeItems.map((item) => (
          <li key={item.name}>{item.name}</li>
        ))}
      </ul>
    </section>
  );
}
