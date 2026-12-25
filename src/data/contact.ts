export const people = [
  { name: 'Rachid Bayed', email: 'rbayed@eqnovia.ma' },
  { name: 'Soufiane Laraichi', email: 'slaraichi@eqnovia.ma' },
];

/** Réglages du formulaire, à renseigner dans le fichier .env (voir .env.example). */
export const contactSettings = {
  /** Numéro WhatsApp au format international, chiffres seuls. */
  whatsapp: (import.meta.env.VITE_WHATSAPP_NUMBER || '212661285981').replace(/\D/g, ''),
  email: import.meta.env.VITE_CONTACT_EMAIL || people[0].email,
  /** En mode démonstration, le formulaire se remplit mais n'envoie rien. */
  demo: import.meta.env.VITE_DEMO === '1',
};
