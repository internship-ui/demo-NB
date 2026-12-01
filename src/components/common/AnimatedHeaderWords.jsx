import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

/**
 * Reusable staggered word-by-word reveal animation for page <h1> headers.
 * Triggers whenever a page appears on screen (initial load, route navigation,
 * navbar click, or page journey navigation).
 */
export default function AnimatedHeaderWords({
  lines = [],
  sectionId = null,
  className = '',
  align = 'center',
  staggerDelay = 0.1,
  initialDelay = 0.08,
  ariaLabel,
  children
}) {
  const [replayKey, setReplayKey] = useState(0);
  const headingRef = useRef(null);

  useEffect(() => {
    if (!sectionId) return;

    const handleOpenSection = (e) => {
      if (e.detail?.id !== sectionId) return;
      const el = headingRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const inView = rect.top < window.innerHeight && rect.bottom > 0;
      if (inView) {
        setReplayKey((prev) => prev + 1);
      }
    };

    window.addEventListener('nbt:open-section', handleOpenSection);
    return () => window.removeEventListener('nbt:open-section', handleOpenSection);
  }, [sectionId]);

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: staggerDelay,
        delayChildren: initialDelay
      }
    }
  };

  const wordVariants = {
    hidden: { y: '105%', opacity: 0, rotate: -2 },
    visible: {
      y: '0%',
      opacity: 1,
      rotate: 0,
      transition: {
        duration: 0.7,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  const computedAriaLabel =
    ariaLabel ||
    lines
      .map((line) =>
        line
          .map((item) => {
            if (typeof item === 'string') return item;
            if (item.parts) return item.parts.map((p) => p.text).join('');
            return item.text;
          })
          .join(' ')
      )
      .join(' ');

  const justifyClass = align === 'left' ? 'justify-start' : 'justify-center';

  return (
    <h1 ref={headingRef} className={className} aria-label={computedAriaLabel}>
      <motion.span
        key={replayKey}
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.1 }}
        className="block"
      >
        {lines.map((line, lineIdx) => (
          <span
            key={lineIdx}
            className={`overflow-hidden flex flex-wrap ${justifyClass} items-center gap-x-3 sm:gap-x-4 py-0.5`}
          >
            {line.map((word, wIdx) => {
              const isObj = typeof word === 'object' && word !== null;
              const wordClass = isObj && word.className ? word.className : '';

              return (
                <motion.span
                  key={`${lineIdx}-${wIdx}`}
                  variants={wordVariants}
                  className={`hero-word ${wordClass}`}
                >
                  {isObj && word.parts
                    ? word.parts.map((part, pIdx) => (
                        <span key={pIdx} className={part.className || ''}>
                          {part.text}
                        </span>
                      ))
                    : isObj
                    ? word.text
                    : word}
                </motion.span>
              );
            })}
          </span>
        ))}
      </motion.span>
      {children}
    </h1>
  );
}
