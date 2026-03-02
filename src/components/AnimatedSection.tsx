import type { PropsWithChildren } from 'react'
import { motion } from 'framer-motion'

type AnimatedSectionProps = PropsWithChildren<{
  className?: string
  id?: string
}>

function AnimatedSection({ className, id, children }: AnimatedSectionProps) {
  return (
    <motion.section
      id={id}
      className={className}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
    >
      {children}
    </motion.section>
  )
}

export default AnimatedSection
