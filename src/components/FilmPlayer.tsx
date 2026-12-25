import { useEffect, useRef, useState } from 'react';
import { media, videosReady } from '../data/media';
import { useInView } from '../hooks/useInView';
import { reducedMotion } from '../hooks/useMediaQuery';
import { useText } from '../locales';

/** Le film démarre sans le son quand il arrive à l'écran ; le son s'active au clic. */
export function FilmPlayer() {
  const { home, common } = useText();
  const stage = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const inView = useInView(stage, 0.4);
  const stoppedByUser = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [sound, setSound] = useState(false);

  useEffect(() => {
    const film = video.current;
    if (!film || !videosReady || reducedMotion()) return;
    if (inView && !stoppedByUser.current) film.play().catch(() => setPlaying(false));
    if (!inView) film.pause();
  }, [inView]);

  const togglePlay = () => {
    const film = video.current;
    if (!film) return;
    stoppedByUser.current = !film.paused;
    if (film.paused) film.play().catch(() => setPlaying(false));
    else film.pause();
  };

  const toggleSound = () => {
    const film = video.current;
    if (!film) return;
    film.muted = sound;
    if (!sound) {
      film.currentTime = 0;
      stoppedByUser.current = false;
      film.play().catch(() => setPlaying(false));
    }
    setSound(!sound);
  };

  return (
    <div className="stage" ref={stage}>
      <video
        ref={video}
        poster={media.film.poster}
        muted
        loop
        playsInline
        preload="none"
        aria-label={home.film.label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        {videosReady && (
          <>
            <source src={media.film.phone} type="video/mp4" media="(max-width: 760px) and (max-aspect-ratio: 2/3)" />
            <source src={media.film.large} type="video/mp4" />
          </>
        )}
      </video>
      {!videosReady && <p className="stage-missing">{home.film.missing}</p>}
      <button type="button" className="stage-sound" disabled={!videosReady} aria-pressed={sound} onClick={toggleSound}>
        {sound ? home.film.soundOff : home.film.soundOn}
      </button>
      <button type="button" className="stage-play" disabled={!videosReady} onClick={togglePlay}>
        {playing ? common.pause : common.play}
      </button>
    </div>
  );
}
