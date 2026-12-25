import { useScroll, useTransform, type MotionStyle } from 'motion/react';
import * as m from 'motion/react-m';
import { useRef } from 'react';
import { FilmPlayer } from '../../components/FilmPlayer';
import { RevealTitle } from '../../components/RevealTitle';
import { reducedMotion } from '../../hooks/useMediaQuery';
import { useText } from '../../locales';

/** En arrivant, le soleil grandit derrière l'écran, qui se redresse. */
export function Film() {
  const { film } = useText().home;
  const section = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: section, offset: ['start end', 'center center'] });
  const sun = useTransform(scrollYProgress, [0, 1], [0.35, 1]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.84, 1]);
  const rotateX = useTransform(scrollYProgress, [0, 1], [22, 0]);
  const still = reducedMotion();

  return (
    <m.section
      ref={section}
      id="film"
      className="film"
      style={still ? undefined : ({ '--sun-size': sun } as MotionStyle)}
    >
      <div className="gutter film-in">
        <div>
          <RevealTitle>{film.title.join('\n')}</RevealTitle>
          <p className="lead">{film.lead}</p>
        </div>
        <m.div style={still ? undefined : { scale, rotateX, transformPerspective: 1100 }}>
          <FilmPlayer />
        </m.div>
      </div>
    </m.section>
  );
}
