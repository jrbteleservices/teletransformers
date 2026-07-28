import React from 'react';
import { motion } from 'framer-motion';
import { fade } from '../animations/variants';

export default function AnimatedBackground({ className = '' }: { className?: string }) {
  return (
    <motion.div
      className={`absolute inset-0 pointer-events-none ${className}`}
      initial="hidden"
      animate="show"
      variants={fade}
      aria-hidden
    />
  );
}
