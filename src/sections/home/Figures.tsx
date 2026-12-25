import * as m from 'motion/react-m';
import { CountUp, onArrival, pace, rise } from '../../components/motion';
import { useText } from '../../locales';

export function Figures() {
  const { home } = useText();
  return (
    <section id="chiffres" className="figures" aria-label={home.figuresLabel}>
      <dl className="gutter">
        {home.figures.map(({ title, text }, index) => (
          <m.div key={title} variants={rise} {...onArrival} transition={{ ...pace, delay: index * 0.1 }}>
            <dt>{title}</dt>
            <dd>
              <CountUp>{text}</CountUp>
            </dd>
          </m.div>
        ))}
      </dl>
    </section>
  );
}
