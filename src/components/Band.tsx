import type { ReactNode } from 'react';
import { RevealTitle } from './RevealTitle';
import { Eyebrow } from './ui';

type Tone = 'white' | 'surface' | 'navy';

/** Section des pages intérieures. */
export const Band = ({ id, tone = 'white', children }: { id?: string; tone?: Tone; children: ReactNode }) => (
  <section id={id} className={`band band-${tone}`}>
    <div className="wrap">{children}</div>
  </section>
);

/** Titre placé au-dessus du contenu de la section. */
export const BandHead = ({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) => (
  <div className="band-head">
    <Eyebrow>{eyebrow}</Eyebrow>
    <RevealTitle>{title}</RevealTitle>
    {text && <p>{text}</p>}
  </div>
);

interface IntroProps { eyebrow: string; title: string; text: string; children?: ReactNode }

/** Colonne de texte d'une section en deux colonnes. */
export const Intro = ({ eyebrow, title, text, children }: IntroProps) => (
  <div className="stack">
    <Eyebrow>{eyebrow}</Eyebrow>
    <RevealTitle>{title}</RevealTitle>
    <p>{text}</p>
    {children}
  </div>
);
