import type { ChangeEvent, Ref } from 'react';
import { cities } from '../../data/cities';
import { useText, type Unit } from '../../locales';
import { Pick, SelectField, TextArea, TextField } from './fields';
import { asksForBill, recapLines, type ContactRequest, type FieldError } from './request';

export interface StepProps {
  request: ContactRequest;
  change: (values: Partial<ContactRequest>) => void;
  legendRef: Ref<HTMLLegendElement>;
}

const units: Unit[] = ['solutions', 'utility', 'electricite', 'exploitation'];
const otherCity = 'autre';

export function UnitStep({ request, legendRef, onUnit }: StepProps & { onUnit: (unit: Unit) => void }) {
  const { unit: text } = useText().contact;
  return (
    <fieldset>
      <legend ref={legendRef} tabIndex={-1}>{text.legend}</legend>
      <div className="picks is-cards">
        {units.map((unit) => (
          <Pick
            key={unit}
            type="radio"
            name="metier"
            label={text[unit].title}
            detail={text[unit].text}
            checked={request.unit === unit}
            onChange={() => onUnit(unit)}
          />
        ))}
      </div>
    </fieldset>
  );
}

export function NeedsStep({ request, change, legendRef, unit }: StepProps & { unit: Unit }) {
  const { needs: text } = useText().contact;
  const toggle = (need: string) =>
    // L'ordre de la liste est conservé, quel que soit l'ordre des clics.
    change({ needs: text[unit].filter((item) => (item === need) !== request.needs.includes(item)) });
  return (
    <fieldset>
      <legend ref={legendRef} tabIndex={-1}>{text.legend}</legend>
      <p className="hint">{text.hint}</p>
      <div className="picks">
        {text[unit].map((need) => (
          <Pick key={need} type="checkbox" label={need} checked={request.needs.includes(need)} onChange={() => toggle(need)} />
        ))}
      </div>
    </fieldset>
  );
}

export function SiteStep({ request, change, legendRef, unit }: StepProps & { unit: Unit }) {
  const { site: text, select } = useText().contact;
  const size = text.size[unit];
  const setTechnical = (label: string) => (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    change({ technical: { ...request.technical, [label]: event.target.value } });

  return (
    <fieldset>
      <legend ref={legendRef} tabIndex={-1}>{text.legend}</legend>
      <p className="hint">{text.hint}</p>
      <div className="fields">
        <label className="field">
          <span>{text.city}</span>
          <select
            value={request.cityIsOther ? otherCity : request.city}
            onChange={({ target }) => {
              const isOther = target.value === otherCity;
              change({ cityIsOther: isOther, city: isOther ? '' : target.value });
            }}
          >
            <option value="">{select}</option>
            {cities.map((city) => (
              <option key={city}>{city}</option>
            ))}
            <option value={otherCity}>{text.otherCity}</option>
          </select>
        </label>
        <SelectField
          label={text.timeline}
          placeholder={select}
          options={text.timelineOptions}
          value={request.timeline}
          onChange={({ target }) => change({ timeline: target.value })}
        />
        {request.cityIsOther && (
          <TextField wide label={text.otherCityField} value={request.city} onChange={({ target }) => change({ city: target.value })} />
        )}
        <SelectField
          wide
          label={size.label}
          placeholder={select}
          options={size.options}
          value={request.size}
          onChange={({ target }) => change({ size: target.value })}
        />
        {asksForBill(unit) && (
          <SelectField
            wide
            label={text.bill}
            placeholder={select}
            options={text.billOptions}
            value={request.bill}
            onChange={({ target }) => change({ bill: target.value })}
          />
        )}
        <details className="is-wide">
          <summary>{text.details}</summary>
          <div className="fields">
            {text.technical[unit].map(({ label, options }) =>
              options ? (
                <SelectField
                  key={label}
                  label={label}
                  placeholder={select}
                  options={options}
                  value={request.technical[label] ?? ''}
                  onChange={setTechnical(label)}
                />
              ) : (
                <TextField key={label} label={label} value={request.technical[label] ?? ''} onChange={setTechnical(label)} />
              ),
            )}
          </div>
        </details>
      </div>
    </fieldset>
  );
}

export function PersonStep({ request, change, legendRef, error }: StepProps & { error: FieldError | null }) {
  const { contact } = useText();
  const { person: text, recap } = contact;
  return (
    <fieldset>
      <legend ref={legendRef} tabIndex={-1}>{text.legend}</legend>
      <div className="fields">
        <TextField
          name="name"
          label={text.name}
          autoComplete="name"
          aria-invalid={error?.field === 'name' || undefined}
          value={request.name}
          onChange={({ target }) => change({ name: target.value })}
        />
        <TextField
          name="company"
          label={text.company}
          autoComplete="organization"
          value={request.company}
          onChange={({ target }) => change({ company: target.value })}
        />
        <TextField
          name="email"
          type="email"
          label={text.email}
          autoComplete="email"
          aria-invalid={error?.field === 'email' || undefined}
          value={request.email}
          onChange={({ target }) => change({ email: target.value })}
        />
        <TextField
          name="phone"
          type="tel"
          label={text.phone}
          autoComplete="tel"
          value={request.phone}
          onChange={({ target }) => change({ phone: target.value })}
        />
        <div className="field is-wide" role="radiogroup" aria-label={text.channel}>
          <span>{text.channel}</span>
          <div className="picks">
            {text.channels.map((channel) => (
              <Pick
                key={channel}
                type="radio"
                name="channel"
                label={channel}
                checked={request.channel === channel}
                onChange={() => change({ channel })}
              />
            ))}
          </div>
        </div>
        <TextArea label={text.message} value={request.message} onChange={({ target }) => change({ message: target.value })} />
      </div>
      <div className="recap">
        <b>{recap.title}</b>
        <dl>
          {recapLines(request, contact).map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </fieldset>
  );
}
