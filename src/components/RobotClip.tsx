import { useEffect, useRef } from 'react';
import { useInView } from '../hooks/useInView';
import { reducedMotion } from '../hooks/useMediaQuery';

interface RobotClipProps { poster: string; video: string; label: string; caption: string }

/** Courte séquence muette, lue seulement quand elle est à l'écran. */
export function RobotClip({ poster, video, label, caption }: RobotClipProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const inView = useInView(ref, 0.3);

  useEffect(() => {
    if (inView && !reducedMotion()) ref.current?.play().catch(() => undefined);
    else ref.current?.pause();
  }, [inView]);

  return (
    <figure className="figure">
      <video ref={ref} src={video} poster={poster} muted loop playsInline preload="none" aria-label={label} />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
