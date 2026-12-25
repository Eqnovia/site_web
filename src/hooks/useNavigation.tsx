import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Unit, View } from '../locales';

const views: View[] = ['accueil', 'solutions', 'utility', 'electricite', 'exploitation', 'realisations'];

/** Un lien vers le formulaire peut déjà cocher un besoin (sa position dans la liste du métier). */
export interface FormRequest { unit: Unit; need: number }
interface Target { view: View; section?: string; visit: number; newPage: boolean }

interface Navigation {
  view: View;
  request: FormRequest | null;
  ask: (request: FormRequest) => void;
}

const NavigationContext = createContext<Navigation | null>(null);

/** L'adresse #solutions ouvre une page, #contact ou #references descend jusqu'à une section. */
function readHash(current: View): Pick<Target, 'view' | 'section'> {
  const name = window.location.hash.slice(1);
  if (views.includes(name as View)) return { view: name as View };
  if (name === 'contact') return { view: current, section: 'contact' };
  if (name === 'residentiel' || name === 'stockage') return { view: 'solutions', section: name };
  if (name === 'references' || name === 'film' || name === 'chiffres') return { view: 'accueil', section: name };
  return { view: 'accueil' };
}

export function NavigationProvider({ children }: { children: ReactNode }) {
  const [target, setTarget] = useState<Target>(() => ({ ...readHash('accueil'), visit: 0, newPage: true }));
  const [request, setRequest] = useState<FormRequest | null>(null);

  useEffect(() => {
    const follow = () =>
      setTarget((now) => {
        const next = readHash(now.view);
        return { ...next, visit: now.visit + 1, newPage: next.view !== now.view };
      });
    // Un second clic sur le même lien ne change pas l'adresse : on rejoue quand même le déplacement.
    const repeat = (event: MouseEvent) => {
      const link = (event.target as Element).closest?.('a[href^="#"]');
      if (link && link.getAttribute('href') === window.location.hash) follow();
    };
    window.addEventListener('hashchange', follow);
    document.addEventListener('click', repeat);
    return () => {
      window.removeEventListener('hashchange', follow);
      document.removeEventListener('click', repeat);
    };
  }, []);

  useEffect(() => {
    // Une nouvelle page s'ouvre directement au bon endroit ; dans la même page, le défilement est animé.
    const behavior = target.newPage ? 'instant' : 'auto';
    if (target.section) document.getElementById(target.section)?.scrollIntoView({ behavior });
    else if (target.visit > 0) window.scrollTo({ top: 0, behavior });
  }, [target]);

  const value = useMemo(() => ({ view: target.view, request, ask: setRequest }), [target.view, request]);
  return <NavigationContext.Provider value={value}>{children}</NavigationContext.Provider>;
}

export function useNavigation() {
  const navigation = useContext(NavigationContext);
  if (!navigation) throw new Error('useNavigation doit être appelé dans NavigationProvider');
  return navigation;
}
