import { Band, BandHead, Intro } from '../components/Band';
import { GridSchematic } from '../components/GridSchematic';
import { PageHero } from '../components/PageHero';
import { ButtonLink, Eyebrow, LinkRows, Points, SpecList } from '../components/ui';
import { media } from '../data/media';
import { useText } from '../locales';

export function Utility() {
  const { nav, utility: text } = useText();
  return (
    <>
      <PageHero
        image={media.heroes.utility}
        alt={text.heroAlt}
        crumb={nav.utility}
        title={text.title}
        lead={text.lead}
        caption={text.heroCaption}
      >
        <ButtonLink href="#contact">
          {text.cta}
        </ButtonLink>
      </PageHero>

      <Band>
        <BandHead {...text.roles} />
        <div className="split">
          {text.roles.list.map(({ eyebrow, title, text: description, points }) => (
            <article key={title} className="role">
              <Eyebrow>{eyebrow}</Eyebrow>
              <h3>{title}</h3>
              <p>{description}</p>
              <Points items={points} />
            </article>
          ))}
        </div>
      </Band>

      <Band tone="navy">
        <div className="split">
          <Intro {...text.ppa}>
            <ButtonLink href="#contact" request={{ unit: 'utility', need: 0 }}>
              {text.ppa.cta}
            </ButtonLink>
            <p className="aside">{text.ppa.note}</p>
          </Intro>
          <SpecList items={text.ppa.specs} />
        </div>
      </Band>

      <Band>
        <div className="split">
          <Intro {...text.park}>
            <SpecList items={text.park.specs} />
          </Intro>
          <GridSchematic />
        </div>
      </Band>

      <Band tone="surface">
        <BandHead {...text.ways} />
        <LinkRows
          rows={text.ways.list.map((row, need) => ({ ...row, href: '#contact', request: { unit: 'utility', need } }))}
        />
      </Band>
    </>
  );
}
