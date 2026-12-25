import { useEffect, useState } from 'react';
import { contactSettings } from '../data/contact';
import { media } from '../data/media';
import { useNavigation } from '../hooks/useNavigation';
import { useText, type Lang } from '../locales';
import { ButtonLink } from './ui';

const links = ['solutions', 'utility', 'electricite', 'exploitation', 'realisations'] as const;

/** Adresse de la même page dans l'autre langue. */
function otherLangHref(lang: Lang) {
  const root = document.documentElement.dataset.root ?? './';
  return `${root}${lang === 'fr' ? 'en/' : ''}${window.location.hash}`;
}

export function Header({ lang, onLang }: { lang: Lang; onLang: (lang: Lang) => void }) {
  const { nav } = useText();
  const { view } = useNavigation();
  const [open, setOpen] = useState(false);
  const [atTop, setAtTop] = useState(true);

  useEffect(() => {
    const update = () => setAtTop(window.scrollY < 40);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [open]);

  const over = view === 'accueil' && atTop;
  return (
    <header className={`header${over ? ' is-over' : ''}`}>
      <div className="header-in">
        <a className="logo" href="#accueil" aria-label={nav.home}>
          <img src={over ? media.logoWhite : media.logo} alt="" width="600" height="195" />
        </a>
        <button type="button" className="menu-button" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
          {nav.menu}
        </button>
        <nav id="nav" className={open ? 'nav is-open' : 'nav'} aria-label={nav.label} onClick={() => setOpen(false)}>
          {links.map((id) => (
            <a key={id} href={`#${id}`} aria-current={view === id ? 'page' : undefined}>
              {nav[id]}
            </a>
          ))}
          <a
            className="lang"
            href={otherLangHref(lang)}
            aria-label={nav.otherLangLabel}
            onClick={(event) => {
              // La démonstration tient dans une seule page : la langue change sur place.
              if (contactSettings.demo) {
                event.preventDefault();
                onLang(lang === 'fr' ? 'en' : 'fr');
              } else {
                event.currentTarget.href = otherLangHref(lang);
              }
            }}
          >
            {nav.otherLang}
          </a>
          <ButtonLink href="#contact">{nav.start}</ButtonLink>
        </nav>
      </div>
    </header>
  );
}
