import { Band, BandHead, Intro } from '../components/Band';
import { PageHero } from '../components/PageHero';
import { RevealTitle } from '../components/RevealTitle';
import { StorageChart } from '../components/StorageChart';
import { ButtonLink, Eyebrow, Figure, Photo, SpecList } from '../components/ui';
import { media } from '../data/media';
import { useText } from '../locales';

export function Solutions() {
  const { nav, home, solutions: text } = useText();
  const { storage, table } = text;
  return (
    <>
      <PageHero lifted image={media.heroes.solutions} alt={text.heroAlt} crumb={nav.solutions} title={text.title} lead={text.lead}>
        <ButtonLink href="#contact" request={{ unit: 'solutions', need: 5 }}>
          {text.cta}
        </ButtonLink>
      </PageHero>

      <section className="plate" aria-label={text.plateLabel}>
        <div className="wrap">
          <ul>
            {text.plate.map(({ label, value, unit }) => (
              <li key={label}>
                <b>
                  {value}
                  <small>{unit}</small>
                </b>
                <span>{label}</span>
              </li>
            ))}
          </ul>
          <p>{text.plateNote}</p>
        </div>
      </section>

      <Band>
        <BandHead {...text.tech} />
        <div className="techs">
          {text.tech.list.map(({ title, text: description, alt }, index) => (
            <article key={title}>
              <Photo src={media.technologies[index]} alt={alt} />
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
        <p className="note">{text.tech.note}</p>
      </Band>

      <Band tone="surface">
        <BandHead {...text.steps} />
        <ol className="steps">
          {text.steps.list.map(({ title, text: description }) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </Band>

      <Band>
        <div className="split">
          <Intro {...text.studies} />
          <SpecList items={text.studies.specs} />
        </div>
      </Band>

      <Band tone="surface">
        <div className="split">
          <Intro {...text.delivery} />
          <SpecList items={text.delivery.specs} />
        </div>
      </Band>

      <Band>
        <div className="split">
          <Intro {...text.operation}>
            <ButtonLink look="line" href="#exploitation">
              {text.operation.cta}
            </ButtonLink>
          </Intro>
          <SpecList items={text.operation.specs} />
        </div>
      </Band>

      <Band tone="surface">
        <BandHead {...table} />
        <div className="table" tabIndex={0} role="group" aria-label={table.title}>
          <table>
            <thead>
              <tr>
                <td />
                {table.columns.map((column) => (
                  <th key={column} scope="col">{column}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {table.rows.map(({ label, cells, strong }) => (
                <tr key={label} className={strong ? 'is-strong' : undefined}>
                  <th scope="row">{label}</th>
                  {cells.map((cell, index) => (
                    <td key={table.columns[index]}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="note">{table.note}</p>
      </Band>

      <Band id="residentiel">
        <div className="split">
          <Intro {...text.home}>
            <ButtonLink look="line" href="#contact" request={{ unit: 'solutions', need: 6 }}>
              {text.home.cta}
            </ButtonLink>
          </Intro>
          <SpecList items={text.home.specs} />
        </div>
      </Band>

      <Band id="stockage" tone="navy">
        <div className="storage-top">
          <div className="stack">
            <Eyebrow>{storage.eyebrow}</Eyebrow>
            <RevealTitle>{storage.title}</RevealTitle>
            <p>{storage.text}</p>
          </div>
          <StorageChart />
        </div>
        <ol className="storage-four">
          {storage.four.map(({ title, text: description }) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ol>
        <div className="storage-diff">
          <h3>{storage.differenceTitle}</h3>
          <ul>
            {storage.difference.map(({ title, text: description }) => (
              <li key={title}>
                <b>{title}</b> {description}
              </li>
            ))}
          </ul>
        </div>
      </Band>

      <Band tone="surface">
        <BandHead {...text.gallery} />
        <div className="trio">
          {text.gallery.list.map((photo, index) => (
            <Figure key={photo.alt} src={media.gallery[index]} {...photo} />
          ))}
        </div>
        <p className="closing">
          <ButtonLink look="ink" href="#realisations">
            {home.hero.references}
          </ButtonLink>
        </p>
      </Band>
    </>
  );
}
