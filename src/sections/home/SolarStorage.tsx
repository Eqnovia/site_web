import { useScroll, useTransform } from 'motion/react';
import * as m from 'motion/react-m';
import { useRef } from 'react';
import { fromLeft, fromRight, inOrder, onArrival, rise } from '../../components/motion';
import { ButtonLink, Eyebrow } from '../../components/ui';
import { media } from '../../data/media';
import { reducedMotion } from '../../hooks/useMediaQuery';
import { useText } from '../../locales';

export function SolarStorage() {
  const { home, nav } = useText();
  const { project } = home;
  const section = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: section, offset: ['start end', 'end start'] });
  const photoY = useTransform(scrollYProgress, [0, 1], ['-9%', '9%']);
  return (
    <section ref={section} className="solar">
      <m.img
        className="solar-photo"
        src={media.heroes.utility}
        alt=""
        loading="lazy"
        decoding="async"
        style={reducedMotion() ? undefined : { y: photoY, scale: 1.2 }}
      />
      <div className="gutter">
        <Eyebrow>{project.eyebrow}</Eyebrow>
        <m.h2 variants={rise} {...onArrival}>
          {project.title}
          <span>
            {project.power[0]} <em>{project.power[1]}</em> {project.storage[0]} <em>{project.storage[1]}</em>
          </span>
        </m.h2>
        <div className="solar-row">
          <m.div variants={fromLeft} {...onArrival}>
            <p className="lead">{project.lead}</p>
            <ButtonLink look="line" href="#utility">
              {nav.utility}
            </ButtonLink>
          </m.div>
          <m.dl variants={inOrder(0.14)} {...onArrival}>
            {project.specs.map(({ title, text }) => (
              <m.div key={title} variants={fromRight}>
                <dt>{title}</dt>
                <dd>{text}</dd>
              </m.div>
            ))}
          </m.dl>
        </div>
        <div className="day" aria-hidden="true">
          <m.i
            style={{ originX: 0 }}
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4 }}
          />
          <b />
        </div>
        <div className="day-legend">
          <span>{project.day}</span>
          <span>{project.night}</span>
        </div>
        <p className="solar-caption">{project.caption}</p>
      </div>
    </section>
  );
}
