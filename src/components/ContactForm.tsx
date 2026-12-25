import * as m from 'motion/react-m';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { people } from '../data/contact';
import { useNavigation } from '../hooks/useNavigation';
import { useText, type Unit } from '../locales';
import { openRequest, writeMessage, type Channel } from '../services/request';
import { NeedsStep, PersonStep, SiteStep, UnitStep } from './contact/Steps';
import { checkPerson, emptyRequest, recapLines, withUnit, type ContactRequest, type FieldError } from './contact/request';
import { inOrder, onArrival, rise } from './motion';
import { RevealTitle } from './RevealTitle';
import { Eyebrow } from './ui';

const lastStep = 4;

/** Section de contact, présente en bas de toutes les pages. Les réponses restent d'une page à l'autre. */
export function ContactForm() {
  const { contact } = useText();
  const { request: asked, view } = useNavigation();
  const [request, setRequest] = useState<ContactRequest>(emptyRequest);
  const [step, setStep] = useState(1);
  const [unitError, setUnitError] = useState(false);
  const [personError, setPersonError] = useState<FieldError | null>(null);
  const [sent, setSent] = useState('');
  const form = useRef<HTMLFormElement>(null);
  const legend = useRef<HTMLLegendElement>(null);
  const moved = useRef(false);
  const { unit } = request;

  const change = (values: Partial<ContactRequest>) => {
    setRequest((now) => ({ ...now, ...values }));
    setSent('');
  };
  const chooseUnit = (next: Unit) => {
    setRequest((now) => withUnit(now, next));
    setUnitError(false);
  };

  // La page ouverte propose son métier, tant que la première étape n'est pas passée.
  useEffect(() => {
    if (view === 'accueil' || view === 'realisations' || step !== 1) return;
    setRequest((now) => withUnit(now, view));
    setUnitError(false);
    // Seul un changement de page compte, pas un retour à la première étape.
  }, [view]);

  // Un bouton du site a demandé un besoin précis : le formulaire s'ouvre à la deuxième étape.
  useEffect(() => {
    if (!asked) return;
    const { unit: next, need } = asked;
    setRequest((now) => {
      const updated = withUnit(now, next);
      const wanted = contact.needs[next][need];
      // Les besoins déjà cochés sont gardés, dans l'ordre de la liste.
      return { ...updated, needs: contact.needs[next].filter((item) => item === wanted || updated.needs.includes(item)) };
    });
    setUnitError(false);
    setStep(2);
  }, [asked, contact]);

  useEffect(() => {
    if (!moved.current) return;
    if (step === lastStep) form.current?.querySelector<HTMLInputElement>('[name="name"]')?.focus();
    else legend.current?.focus();
  }, [step]);

  const goTo = (next: number) => {
    moved.current = true;
    setPersonError(null);
    setSent('');
    setStep(next);
  };

  const send = (channel: Channel) => {
    const error = checkPerson(request, contact.errors);
    setPersonError(error);
    if (error) {
      setSent('');
      form.current?.querySelector<HTMLInputElement>(`[name="${error.field}"]`)?.focus();
      return;
    }
    setSent(openRequest(channel, writeMessage(contact.mailSubject, recapLines(request, contact)), contact));
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (step === lastStep) send('whatsapp');
    else if (!unit) setUnitError(true);
    else goTo(step + 1);
  };

  const stepProps = { request, change, legendRef: legend };
  const error = unitError ? contact.errors.unit : personError?.message;
  return (
    <section id="contact" className="contact">
      <div className="wrap split">
        <div className="stack">
          <Eyebrow>{contact.eyebrow}</Eyebrow>
          <RevealTitle>{contact.title}</RevealTitle>
          <p>{contact.text}</p>
          <m.div className="people" variants={inOrder(0.12)} {...onArrival}>
            {people.map(({ name, email }) => (
              <m.a key={email} href={`mailto:${email}`} variants={rise}>
                <b>{name}</b>
                <span>{email}</span>
              </m.a>
            ))}
          </m.div>
        </div>

        <m.form ref={form} className="form" noValidate onSubmit={submit} variants={rise} {...onArrival}>
          <div className="form-progress">
            <p aria-live="polite">{contact.step(step, lastStep)}</p>
            <div aria-hidden="true">
              {Array.from({ length: lastStep }, (_, index) => (
                <i key={index} className={index < step ? 'is-on' : undefined} />
              ))}
            </div>
          </div>

          <div className="form-step" key={step}>
            {step === 1 && <UnitStep {...stepProps} onUnit={chooseUnit} />}
            {step === 2 && unit && <NeedsStep {...stepProps} unit={unit} />}
            {step === 3 && unit && <SiteStep {...stepProps} unit={unit} />}
            {step === 4 && <PersonStep {...stepProps} error={personError} />}
          </div>

          {error && <p className="form-error" role="alert">{error}</p>}

          <div className="form-nav">
            {step > 1 && (
              <button type="button" className="btn btn-line" onClick={() => goTo(step - 1)}>
                {contact.back}
              </button>
            )}
            <button type="submit" className="btn btn-sun">
              {step === lastStep ? contact.sendWhatsApp : contact.next}
            </button>
            {step === lastStep && (
              <button type="button" className="btn btn-line" onClick={() => send('email')}>
                {contact.sendEmail}
              </button>
            )}
          </div>
          <p className="form-sent" role="status">{sent}</p>
        </m.form>
      </div>
    </section>
  );
}
