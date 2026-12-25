import { Band, BandHead, Intro } from '../components/Band';
import { PageHero } from '../components/PageHero';
import { ButtonLink, Figure, Points, SpecList } from '../components/ui';
import { media } from '../data/media';
import { useText } from '../locales';

export function Electrical() {
  const { nav, electricite: text } = useText();
  const { power, signal, sectors, contractors } = text;
  return (
    <>
      <PageHero image={media.heroes.electricite} alt={text.heroAlt} crumb={nav.electricite} title={text.title} lead={text.lead}>
        <ButtonLink href="#contact">
          {text.cta}
        </ButtonLink>
      </PageHero>

      <Band>
        <div className="split">
          <Intro {...power}>
            <Figure src={media.switchgear} alt={power.alt} caption={power.caption} />
          </Intro>
          <SpecList items={power.specs} />
        </div>
      </Band>

      <Band tone="surface">
        <div className="split">
          <SpecList items={signal.specs} />
          <Intro {...signal}>
            <Figure src={media.cabling} alt={signal.alt} caption={signal.caption} />
          </Intro>
        </div>
      </Band>

      <Band>
        <BandHead {...sectors} />
        <div className="split">
          {sectors.list.map(({ title, text: description, points }) => (
            <article key={title} className="stack sector">
              <h3>{title}</h3>
              <p>{description}</p>
              <Points items={points} />
            </article>
          ))}
        </div>
      </Band>

      <Band tone="navy">
        <div className="split">
          <Intro {...contractors}>
            <Points items={contractors.points} />
          </Intro>
          <Figure src={media.cableDrums} alt={contractors.alt} caption={contractors.caption} />
        </div>
      </Band>
    </>
  );
}
