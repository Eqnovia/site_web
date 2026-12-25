import * as m from 'motion/react-m';
import { useState } from 'react';
import { fromLeft, fromRight, inOrder, onArrival } from '../../components/motion';
import { RevealTitle } from '../../components/RevealTitle';
import { Eyebrow } from '../../components/ui';
import { useText } from '../../locales';

/** Le texte du panneau change avec le profil survolé. */
const swap = { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.35 } };

/** « Vous êtes… » : chaque profil mène au métier qui lui correspond. */
export function Who() {
  const { home, nav } = useText();
  const { who } = home;
  const [current, setCurrent] = useState(0);
  const chosen = who.list[current];
  return (
    <section className="who">
      <div className="gutter who-in">
        <div>
          <Eyebrow>{who.eyebrow}</Eyebrow>
          <RevealTitle>{who.title}</RevealTitle>
          <m.div className="who-list" variants={inOrder()} {...onArrival}>
            {who.list.map(({ title, text, to, section }, index) => (
              <m.a
                key={title}
                variants={fromLeft}
                href={`#${section ?? to}`}
                className={index === current ? 'is-on' : undefined}
                onMouseEnter={() => setCurrent(index)}
                onFocus={() => setCurrent(index)}
              >
                <b>{title}</b>
                <span>{text}</span>
                <i>{nav[to]}</i>
              </m.a>
            ))}
          </m.div>
        </div>
        <m.div className="who-panel" aria-hidden="true" variants={fromRight} {...onArrival}>
          <m.p key={`text-${current}`} {...swap}>
            {chosen.text}
          </m.p>
          <div>
            <span>{who.entry}</span>
            <m.b key={`job-${current}`} {...swap}>
              {nav[chosen.to]}
            </m.b>
          </div>
        </m.div>
      </div>
    </section>
  );
}
