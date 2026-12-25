import type { Locale, Unit } from '../../locales';
import type { RecapLine } from '../../services/request';

export interface ContactRequest {
  unit: Unit | null;
  needs: string[];
  city: string;
  /** Vrai quand la ville n'est pas dans la liste. */
  cityIsOther: boolean;
  timeline: string;
  size: string;
  bill: string;
  technical: Record<string, string>;
  name: string;
  company: string;
  email: string;
  phone: string;
  channel: string;
  message: string;
}

export const emptyRequest: ContactRequest = {
  unit: null,
  needs: [],
  city: '',
  cityIsOther: false,
  timeline: '',
  size: '',
  bill: '',
  technical: {},
  name: '',
  company: '',
  email: '',
  phone: '',
  channel: '',
  message: '',
};

/** La facture d'électricité n'a de sens que pour ces deux métiers. */
export const asksForBill = (unit: Unit) => unit === 'solutions' || unit === 'utility';

/** Changer de métier efface les réponses qui dépendaient du précédent. */
export const withUnit = (request: ContactRequest, unit: Unit): ContactRequest =>
  request.unit === unit ? request : { ...request, unit, needs: [], size: '', bill: '', technical: {} };

/** Lignes remplies, dans l'ordre du formulaire : récapitulatif à l'écran et message envoyé. */
export function recapLines(request: ContactRequest, text: Locale['contact']): RecapLine[] {
  const { unit } = request;
  if (!unit) return [];
  const { site, person, recap } = text;
  const lines: RecapLine[] = [
    [recap.project, text.unit[unit].title],
    [recap.need, request.needs.join(', ')],
    [site.city, request.city],
    [site.timeline, request.timeline],
    [site.size[unit].label, request.size],
    [site.bill, request.bill],
    ...site.technical[unit].map(({ label }): RecapLine => [label, request.technical[label] ?? '']),
    [person.name, request.name],
    [person.company, request.company],
    [person.email, request.email],
    [person.phone, request.phone],
    [person.channel, request.channel],
    [person.message, request.message],
  ];
  return lines.map(([label, value]): RecapLine => [label, value.trim()]).filter(([, value]) => value !== '');
}

export type FieldError = { field: 'name' | 'email'; message: string };

/** Un nom, puis de quoi répondre : un e-mail valide ou un téléphone. */
export function checkPerson({ name, email, phone }: ContactRequest, errors: Locale['contact']['errors']): FieldError | null {
  if (!name.trim()) return { field: 'name', message: errors.name };
  if (!email.trim() && !phone.trim()) return { field: 'email', message: errors.reach };
  if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return { field: 'email', message: errors.email };
  return null;
}
