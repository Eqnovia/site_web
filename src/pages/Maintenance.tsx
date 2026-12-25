import { Band, BandHead, Intro } from '../components/Band';
import { PageHero } from '../components/PageHero';
import { RobotClip } from '../components/RobotClip';
import { ButtonLink, Figure, LinkRows, SpecList } from '../components/ui';
import { media, videosReady } from '../data/media';
import type { FormRequest } from '../hooks/useNavigation';
import { useText } from '../locales';

/** Destination de chaque situation, dans l'ordre des textes. */
const caseLinks: { href: string; request?: FormRequest }[] = [
  { href: '#solutions' },
  { href: '#utility' },
  { href: '#contact', request: { unit: 'exploitation', need: 4 } },
];

export function Maintenance() {
  const { nav, exploitation: text } = useText();
  return (
    <>
      <PageHero image={media.heroes.exploitation} alt={text.heroAlt} crumb={nav.exploitation} title={text.title} lead={text.lead}>
        <ButtonLink href="#contact">
          {text.cta}
        </ButtonLink>
      </PageHero>

      <Band>
        <div className="split">
          <Intro {...text.contract} />
          <SpecList items={text.contract.specs} />
        </div>
      </Band>

      <Band tone="surface">
        <div className="trio">
          {text.gallery.map(({ caption, alt }, index) => {
            const { src, video } = media.maintenance[index];
            return video && videosReady ? (
              <RobotClip key={src} poster={src} video={video} label={alt} caption={caption} />
            ) : (
              <Figure key={src} src={src} alt={alt} caption={caption} />
            );
          })}
        </div>
      </Band>

      <Band tone="surface">
        <div className="split">
          <Intro {...text.reports} />
          <SpecList items={text.reports.specs} />
        </div>
      </Band>

      <Band>
        <BandHead {...text.cases} />
        <LinkRows rows={text.cases.list.map((row, index) => ({ ...row, ...caseLinks[index] }))} />
      </Band>
    </>
  );
}
