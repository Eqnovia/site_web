import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react';

const Field = ({ label, wide, children }: { label: string; wide?: boolean; children: ReactNode }) => (
  <label className={wide ? 'field is-wide' : 'field'}>
    <span>{label}</span>
    {children}
  </label>
);

type InputProps = InputHTMLAttributes<HTMLInputElement> & { label: string; wide?: boolean };
export const TextField = ({ label, wide, ...props }: InputProps) => (
  <Field label={label} wide={wide}>
    <input type="text" {...props} />
  </Field>
);

type AreaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string };
export const TextArea = ({ label, ...props }: AreaProps) => (
  <Field label={label} wide>
    <textarea rows={3} {...props} />
  </Field>
);

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
  wide?: boolean;
  placeholder: string;
  options: string[];
};
export const SelectField = ({ label, wide, placeholder, options, ...props }: SelectProps) => (
  <Field label={label} wide={wide}>
    <select {...props}>
      <option value="">{placeholder}</option>
      {options.map((option) => (
        <option key={option}>{option}</option>
      ))}
    </select>
  </Field>
);

interface PickProps extends InputHTMLAttributes<HTMLInputElement> {
  type: 'radio' | 'checkbox';
  label: string;
  /** Présent sur les grandes cartes de la première étape. */
  detail?: string;
}
/** Case ou bouton radio présenté comme une étiquette cliquable. */
export const Pick = ({ label, detail, ...props }: PickProps) => (
  <label className={detail ? 'pick is-card' : 'pick'}>
    <input {...props} />
    <b>{label}</b>
    {detail && <small>{detail}</small>}
  </label>
);
