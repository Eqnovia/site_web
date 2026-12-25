import type { ReactNode } from 'react';
import { useText } from '../locales';

interface PageHeroProps {
  image: string;
  alt: string;
  crumb: string;
  title: string;
  lead: string;
  caption?: string;
  /** Laisse la place au bandeau de chiffres qui chevauche la bannière. */
  lifted?: boolean;
  children: ReactNode;
}

export function PageHero({ image, alt, crumb, title, lead, caption, lifted, children }: PageHeroProps) {
  const { nav } = useText();
  return (
    <section className={`page-hero${lifted ? ' is-lifted' : ''}`}>
      <img src={image} alt={alt} />
      <div className="wrap">
        <p className="crumb">
          <a href="#accueil" aria-label={nav.home}>
            Eqnovia
          </a>{' '}
          / {crumb}
        </p>
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
        <div className="cta">{children}</div>
        {caption && <p className="caption">{caption}</p>}
      </div>
    </section>
  );
}
