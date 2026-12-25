import * as m from 'motion/react-m';
import { fromLeft, onArrival } from '../../components/motion';
import { RevealTitle } from '../../components/RevealTitle';
import { Eyebrow, Photo } from '../../components/ui';
import { media } from '../../data/media';
import { useText, type Unit } from '../../locales';

const order: Unit[] = ['solutions', 'utility', 'electricite', 'exploitation'];

export function Jobs() {
  const { home, nav } = useText();
  const { jobs } = home;
  return (
    <section className="jobs">
      <div className="gutter">
        <div className="jobs-head">
          <Eyebrow>{jobs.eyebrow}</Eyebrow>
          <RevealTitle>{jobs.title}</RevealTitle>
          <p className="lead">{jobs.lead}</p>
        </div>
      </div>
      <div className="jobs-list">
        {order.map((id) => (
          <a key={id} href={`#${id}`}>
            <m.span className="gutter jobs-row" variants={fromLeft} {...onArrival}>
              <span className="jobs-pic">
                <Photo src={media.jobs[id]} alt="" />
              </span>
              <span className="jobs-name">{nav[id]}</span>
              <span className="jobs-text">{jobs.list[id].text}</span>
              <span className="jobs-tags">
                {jobs.list[id].tags.map((tag) => (
                  <i key={tag}>{tag}</i>
                ))}
              </span>
              <span className="jobs-go">{jobs.more}</span>
            </m.span>
          </a>
        ))}
      </div>
    </section>
  );
}
