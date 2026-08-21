import { motion } from 'framer-motion'

/**
 * Fade-up-on-scroll wrapper. Animates once when it enters the viewport.
 */
export default function Reveal({ children, delay = 0, y = 34, className, as = 'div' }) {
  const MotionTag = motion[as] || motion.div
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </MotionTag>
  )
}
