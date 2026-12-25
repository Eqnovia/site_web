/**
 * Tous les médias du site, au même endroit.
 * Pour remplacer une photo, déposez le nouveau fichier dans public/ et changez son chemin ici.
 */
const root = document.documentElement.dataset.root ?? './';
const file = (path: string) => `${root}${path}`;
const job = (name: string) => file(`images/metiers/${name}`);
const ref = (name: string) => file(`images/references/${name}`);

/**
 * Film de 70 secondes et séquence du robot (public/videos). Mettre à true quand les fichiers d'origine
 * sont en place : d'ici là, le site montre leur image fixe et désactive les commandes de lecture.
 */
export const videosReady = false;

export const media = {
  logo: file('images/logo/eqnovia.png'),
  logoWhite: file('images/logo/eqnovia-blanc.png'),

  reel: {
    poster: file('images/metiers/hero-poster.jpg'),
    phone: file('videos/hero-telephone.mp4'),
    large: file('videos/hero.mp4'),
  },
  film: {
    poster: file('images/metiers/film-poster.jpg'),
    phone: file('videos/film-eqnovia-telephone.mp4'),
    large: file('videos/film-eqnovia-1080.mp4'),
  },

  clients: [
    { name: 'Tube et Profil', src: file('images/clients/tube-et-profil.png') },
    { name: 'Riva Industries', src: file('images/clients/riva.png') },
    { name: 'Safran', src: file('images/clients/safran.png') },
    { name: 'Akwel', src: file('images/clients/akwel.png') },
    { name: 'Frigo 2020', src: file('images/clients/frigo2020.png') },
    { name: 'Eco Transfo', src: file('images/clients/ecotransfo.png') },
  ],

  jobs: {
    solutions: job('rond-solutions.jpg'),
    utility: job('rond-utility.jpg'),
    electricite: job('rond-electricite.jpg'),
    exploitation: job('om-robot.jpg'),
  },
  heroes: {
    solutions: job('install-wide.jpg'),
    utility: job('utility-plant.jpg'),
    electricite: job('switchgear-room.jpg'),
    exploitation: job('om-wash-back.jpg'),
  },

  team: job('team-lineup.jpg'),
  technologies: [job('roof-sky.jpg'), job('storage.jpg'), job('ev.jpg'), job('ombriere.jpg')],
  gallery: [
    job('aerial-2.jpg'),
    job('install.jpg'),
    job('inverters.jpg'),
    job('team-briefing.jpg'),
    job('engineers.jpg'),
    job('om-close.jpg'),
  ],
  switchgear: job('switchgear.jpg'),
  cabling: job('cabling.jpg'),
  cableDrums: job('cable-drums.jpg'),
  maintenance: [
    { src: job('om-robot.jpg') },
    { src: job('om-robot-clip.jpg'), video: file('videos/robot-nettoyage.mp4') },
    { src: job('om-wash.jpg') },
    { src: job('inverter-tech.jpg') },
    { src: job('om-tech.jpg') },
    { src: job('om-cable.jpg') },
  ] as { src: string; video?: string }[],

  homeShots: ['tp-1', 'riva-1', 'conti-1', 'frigo-1', 'eco-1', 'riva-2', 'autre-sol', 'tp-2', 'conti-3', 'autre-ombriere'].map(
    (name) => ref(`${name}-s.jpg`),
  ),
  otherProjects: ['autre-sol', 'autre-ombriere', 'autre-tri', 'autre-thermo'].map((name) => ref(`${name}-s.jpg`)),
  project: (name: string) => ({ large: ref(`${name}.jpg`), small: ref(`${name}-s.jpg`) }),
};
