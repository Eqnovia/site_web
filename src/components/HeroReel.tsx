import { useScroll, useTransform } from 'motion/react';
import * as m from 'motion/react-m';
import { useEffect, useRef, useState } from 'react';
import { media } from '../data/media';
import { reelShots, titleShots } from '../data/reel';
import { reducedMotion } from '../hooks/useMediaQuery';
import { useText } from '../locales';
import { pace, rise } from './motion';
import { WipeLine } from './RevealTitle';
import { ButtonLink } from './ui';

/** Bannière d'accueil : film en fond, un trait de progression par plan. */
export function HeroReel() {
  const { home, nav, common } = useText();
  const video = useRef<HTMLVideoElement>(null);
  const still = reducedMotion();
  const [playing, setPlaying] = useState(!still);
  const [shot, setShot] = useState(0);
  /** Nombre de passages du bandeau sur le titre, après son apparition. */
  const [passes, setPasses] = useState(0);

  // En quittant la bannière, le film et les textes glissent à des vitesses différentes.
  const section = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end start'] });
  const filmY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const filmScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const textOpacity = useTransform(scrollYProgress, [0.15, 0.75], [1, 0]);

  const followShot = () => {
    const time = video.current?.currentTime ?? 0;
    setShot(Math.max(0, reelShots.findLastIndex((start) => time >= start)));
  };

  const lastShot = useRef(shot);
  useEffect(() => {
    if (shot === lastShot.current) return;
    lastShot.current = shot;
    if (titleShots.includes(shot) && !still) setPasses((count) => count + 1);
  }, [shot, still]);

  const toggle = () => {
    const film = video.current;
    if (!film) return;
    if (film.paused) film.play().catch(() => setPlaying(false));
    else film.pause();
  };

  return (
    <section ref={section} className="hero">
      <m.video
        ref={video}
        className="hero-video"
        style={still ? undefined : { y: filmY, scale: filmScale }}
        poster={media.reel.poster}
        autoPlay={!still}
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        onTimeUpdate={followShot}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        <source src={media.reel.phone} type="video/mp4" media="(max-width: 760px)" />
        <source src={media.reel.large} type="video/mp4" />
      </m.video>
      <m.div className="gutter hero-in" style={still ? undefined : { y: textY, opacity: textOpacity }}>
        <h1 key={passes} className={passes ? 'is-passing' : 'is-revealing'}>
          {home.hero.title.map((line, index) => (
            <WipeLine key={line} text={line} index={index} />
          ))}
        </h1>
        <m.div className="hero-row" variants={rise} initial="hidden" animate="shown" transition={{ ...pace, delay: 0.55 }}>
          <p className="lead">{home.hero.lead}</p>
          <div className="cta">
            <ButtonLink href="#contact">{nav.start}</ButtonLink>
            <ButtonLink look="line" href="#references">
              {home.hero.references}
            </ButtonLink>
          </div>
        </m.div>
        <m.div className="hero-foot" variants={rise} initial="hidden" animate="shown" transition={{ ...pace, delay: 0.75 }}>
          <span className="ticks" aria-hidden="true">
            {reelShots.map((start, index) => (
              <i key={start} className={index <= shot ? 'is-on' : undefined} />
            ))}
          </span>
          <button type="button" onClick={toggle}>
            {playing ? common.pause : common.play}
          </button>
        </m.div>
      </m.div>
    </section>
  );
}
