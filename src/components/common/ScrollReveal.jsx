import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const SMOOTH_EASE = [0.22, 1, 0.36, 1];

/**
 * Reusable scroll reveal wrapper for sections, headings, paragraphs, images, and cards.
 * Uses GPU-composited opacity + translateY transitions and triggers only when entering viewport.
 */
export default function ScrollReveal({
  children,
  delay = 0,
  duration = 0.55,
  y = 22,
  amount = 0.08,
  className = '',
  as = 'div',
  ...props
}) {
  const shouldReduceMotion = useReducedMotion();
  const Component = motion[as] || motion.div;

  return (
    <Component
      initial={shouldReduceMotion ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={shouldReduceMotion ? { duration: 0 } : { duration, delay, ease: SMOOTH_EASE }}
      className={className}
      {...props}
    >
      {children}
    </Component>
  );
}

/**
 * Reusable stagger container whose ScrollStaggerItem children reveal sequentially on scroll entry.
 */
export function ScrollStaggerContainer({
  children,
  stagger = 0.09,
  delayChildren = 0.05,
  amount = 0.06,
  className = '',
  ...props
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : 'hidden'}
      whileInView="visible"
      viewport={{ once: true, amount }}
      variants={{
        hidden: {},
        visible: {
          transition: shouldReduceMotion
            ? { duration: 0 }
            : {
                staggerChildren: stagger,
                delayChildren
              }
        }
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function ScrollStaggerItem({
  children,
  y = 22,
  duration = 0.55,
  className = '',
  ...props
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration, ease: SMOOTH_EASE }
        }
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}
