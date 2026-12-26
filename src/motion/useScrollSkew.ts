import { useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from 'motion/react';

export function useScrollSkew(max = 2.5) {
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { stiffness: 260, damping: 40 });
  return useTransform(velocity, [-2500, 0, 2500], reduced ? [0, 0, 0] : [max, 0, -max]);
}
