import * as m from 'motion/react-m';
import { fromRight, inOrder, onArrival, rise, unfold } from '../../components/motion';
import { RevealTitle } from '../../components/RevealTitle';
import { Eyebrow } from '../../components/ui';
import { media } from '../../data/media';
import { useText } from '../../locales';

export function Difference() {
  const { difference } = useText().home;
  const { timeline } = difference;
  return (
    <section className="diff">
      <div className="gutter">
        <m.div className="diff-in" {...onArrival}>
          <m.img src={media.team} alt={difference.photoAlt} loading="lazy" decoding="async" variants={unfold()} />
          <div className="stack">
            <Eyebrow>{difference.eyebrow}</Eyebrow>
            <RevealTitle>{difference.title}</RevealTitle>
            <m.p variants={rise} {...onArrival}>
              {difference.text}
            </m.p>
            <m.ul className="points" variants={inOrder(0.14)} {...onArrival}>
              {difference.points.map((point) => (
                <m.li key={point} variants={fromRight}>
                  {point}
                </m.li>
              ))}
            </m.ul>
          </div>
        </m.div>
        <m.div className="timeline" role="img" aria-label={timeline.label} {...onArrival}>
          <m.div variants={unfold()}>
            <p>{timeline.before}</p>
            <div className="timeline-before">
              {timeline.beforeSteps.map((step) => (
                <span key={step}>{step}</span>
              ))}
            </div>
          </m.div>
          <m.div variants={unfold(0.7)}>
            <p>
              {timeline.after[0]}
              <sup>{timeline.after[1]}</sup>
              {timeline.after[2]}
            </p>
            <div className="timeline-after">
              {timeline.afterSteps.map((step) => (
                <span key={step}>{step}</span>
              ))}
            </div>
            <div className="timeline-years" />
            <div className="timeline-ends">
              <span>{timeline.firstYear}</span>
              <span>{timeline.lastYear}</span>
            </div>
          </m.div>
        </m.div>
      </div>
    </section>
  );
}
