import { useEffect, useRef } from 'react';

export default function HeroVideo() {
  const ref = useRef(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return undefined;
    video.muted = true;
    const start = () => {
      const playing = video.play();
      if (playing) playing.catch(() => {});
    };
    start();
    document.addEventListener('visibilitychange', start);
    window.addEventListener('focus', start);
    document.addEventListener('pointerdown', start);
    return () => {
      document.removeEventListener('visibilitychange', start);
      window.removeEventListener('focus', start);
      document.removeEventListener('pointerdown', start);
    };
  }, []);

  return (
    <video
      ref={ref}
      className="hero-video"
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      poster="/hero-poster.jpg"
      tabIndex={-1}
      disablePictureInPicture
      aria-hidden="true"
    >
      <source src="/hero-cake.mp4" type="video/mp4" />
    </video>
  );
}
