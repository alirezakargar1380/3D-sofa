'use client';

import { LazyMotion, domAnimation } from 'framer-motion';
import type { ReactNode } from 'react';

// ----------------------------------------------------------------------
// `m` components (MotionViewport, varFade children, ...) only animate
// inside a LazyMotion provider. Without it they stay in their `hidden`
// variant forever, so wrapped elements never show.

export default function MotionLazy({ children }: { children: ReactNode }) {
  return <LazyMotion features={domAnimation}>{children}</LazyMotion>;
}
