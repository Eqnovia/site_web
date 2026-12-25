import * as m from 'motion/react-m';
import { inOrder, onArrival, rise } from '../../components/motion';
import { RevealTitle } from '../../components/RevealTitle';
import { ButtonLink, Eyebrow, Photo } from '../../components/ui';
import { media } from '../../data/media';
import { useText } from '../../locales';

export function References() {
  const { references } = useText().home;
  return (
    <section id="references" className="refs">
      <div className="gutter">
        <div className="refs-head">
          <div>
            <Eyebrow>{references.eyebrow}</Eyebrow>
            <RevealTitle>{references.title}</RevealTitle>
          </div>
          <ButtonLink look="ink" href="#realisations">
            {references.all}
          </ButtonLink>
        </div>
        <m.div
          className="refs-strip"
          role="group"
          aria-label={references.label}
          tabIndex={0}
          variants={inOrder(0.07)}
          {...onArrival}
        >
          {references.shots.map(({ title, text }, index) => (
            <m.figure key={media.homeShots[index]} variants={rise} whileHover={{ y: -8, transition: { duration: 0.25 } }}>
              <Photo src={media.homeShots[index]} alt={`${title}, ${text}`} />
              <figcaption>
                <b>{title}</b>
                <span>{text}</span>
              </figcaption>
            </m.figure>
          ))}
        </m.div>
        <p className="refs-note">{references.note}</p>
      </div>
    </section>
  );
}
