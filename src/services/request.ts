import { contactSettings } from '../data/contact';
import type { Locale } from '../locales';

export type Channel = 'whatsapp' | 'email';
export type RecapLine = [label: string, value: string];

/** Le message que la personne enverra elle-même depuis WhatsApp ou sa messagerie. */
export const writeMessage = (title: string, lines: RecapLine[]) =>
  [title, '', ...lines.map(([label, value]) => `${label} : ${value}`)].join('\n');

/**
 * Ouvre WhatsApp ou la messagerie avec la demande prête. Aucune donnée ne passe par un serveur.
 * Renvoie la phrase à afficher sous le formulaire.
 */
export function openRequest(channel: Channel, message: string, contact: Locale['contact']) {
  const { demo, email, whatsapp } = contactSettings;
  if (demo) return contact.sent.demo;

  const body = encodeURIComponent(message);
  if (channel === 'whatsapp') {
    if (!whatsapp) return contact.sent.noWhatsApp;
    window.open(`https://wa.me/${whatsapp}?text=${body}`, '_blank', 'noopener');
    return contact.sent.whatsapp(email);
  }
  window.location.href = `mailto:${email}?subject=${encodeURIComponent(contact.mailSubject)}&body=${body}`;
  return contact.sent.email(email);
}
