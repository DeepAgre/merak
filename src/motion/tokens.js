// Durations are seconds. Keep motion timing and easing definitions here.
export const motionTokens = Object.freeze({
  duration: { fast: 0.2, medium: 0.35, reveal: 0.8, cover: 0.38, loaderExit: 0.24, reduced: 0.01 },
  ease: { out: 'power3.out', cover: 'power2.inOut', linear: 'none' },
  bezier: { out: [0.22, 1, 0.36, 1], cover: [0.76, 0, 0.24, 1] },
  stagger: 0.06,
  imageScale: 1.08,
  parallax: 5,
  loaderDeadline: 1100,
  loaderSessionKey: 'merak-motion-intro-seen',
});

export function installMotionTokens() {
  const style = document.documentElement.style;
  style.setProperty('--dur-fast', `${motionTokens.duration.fast}s`);
  style.setProperty('--dur-mid', `${motionTokens.duration.medium}s`);
  style.setProperty('--dur-slow', `${motionTokens.duration.reveal}s`);
  style.setProperty('--ease-out', `cubic-bezier(${motionTokens.bezier.out.join(',')})`);
  style.setProperty('--ease-cover', `cubic-bezier(${motionTokens.bezier.cover.join(',')})`);
}
