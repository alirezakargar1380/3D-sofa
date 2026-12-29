'use client';

import { m } from 'framer-motion';
import type { ReactNode } from 'react';

import { varContainer } from './variants';

export default function MotionViewport({ children }: { children: ReactNode }) {
  return (
    <m.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-80px' }}
      variants={varContainer}
    >
      {children}
    </m.div>
  );
}
