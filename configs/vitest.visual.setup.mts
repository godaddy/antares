import { beforeAll } from 'vitest';

const DISABLE_MOTION = `
*, *::before, *::after {
  transition-duration: 0s !important;
  transition-delay: 0s !important;
  scroll-behavior: auto !important;
}

*:not([style*="animation-timeline"]), *::before, *::after {
  animation-duration: 0s !important;
  animation-delay: 0s !important;
}
`;

beforeAll(function disableMotion() {
  // Scroll-driven animations (React Aria's Sheet sets them inline) track scroll position, and a
  // time-based duration freezes them at their end keyframe, so they are left running.
  if (document.getElementById('vitest-disable-motion')) return;
  const style = document.createElement('style');
  style.id = 'vitest-disable-motion';
  style.textContent = DISABLE_MOTION;
  document.head.append(style);
});
