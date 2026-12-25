import type { Locale } from '../locales/fr';

export interface Project {
  id: keyof Locale['realisations']['projects'];
  name: string;
  photos: string[];
  inProgress?: boolean;
}

/** Ordre d'affichage de la page Références. Les textes sont dans src/locales. */
export const projects: Project[] = [
  { id: 'tube', name: 'Tube et Profil', photos: ['tp-1', 'tp-2', 'tp-3'] },
  { id: 'riva', name: 'Riva Industries', photos: ['riva-1', 'riva-2', 'riva-3'], inProgress: true },
  { id: 'contifibre', name: 'Contifibre', photos: ['conti-1', 'conti-2', 'conti-3', 'conti-4'] },
  { id: 'frigo', name: 'Frigo 2020', photos: ['frigo-1', 'frigo-2', 'frigo-3'] },
  { id: 'eco', name: 'Eco Transfo', photos: ['eco-1', 'eco-2', 'eco-3'] },
];
