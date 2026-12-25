import type { AnchorHTMLAttributes, ImgHTMLAttributes, ReactNode } from 'react';
import { useNavigation, type FormRequest } from '../hooks/useNavigation';

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  look?: 'sun' | 'line' | 'ink';
  /** Pré-remplit le formulaire avant d'y descendre. */
  request?: FormRequest;
}

export function ButtonLink({ look = 'sun', request, onClick, className = '', ...props }: ButtonLinkProps) {
  const { ask } = useNavigation();
  return (
    <a
      {...props}
      className={`btn btn-${look} ${className}`.trim()}
      onClick={(event) => {
        if (request) ask(request);
        onClick?.(event);
      }}
    />
  );
}

export const Eyebrow = ({ children }: { children: ReactNode }) => <p className="eyebrow">{children}</p>;

export const Photo = (props: ImgHTMLAttributes<HTMLImageElement>) => (
  <img alt="" loading="lazy" decoding="async" {...props} />
);

export function Figure({ src, alt, caption }: { src: string; alt: string; caption?: string }) {
  return (
    <figure className="figure">
      <Photo src={src} alt={alt} />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

export const Points = ({ items }: { items: string[] }) => (
  <ul className="points">
    {items.map((point) => (
      <li key={point}>{point}</li>
    ))}
  </ul>
);

export const SpecList = ({ items }: { items: { title: string; text: string }[] }) => (
  <dl className="specs">
    {items.map(({ title, text }) => (
      <div key={title}>
        <dt>{title}</dt>
        <dd>{text}</dd>
      </div>
    ))}
  </dl>
);

interface Row { title: string; text: string; action: string; href: string; request?: FormRequest }

/** Lignes cliquables : un profil, une explication, une action. */
export function LinkRows({ rows }: { rows: Row[] }) {
  const { ask } = useNavigation();
  return (
    <div className="rows">
      {rows.map(({ title, text, action, href, request }) => (
        <a key={title} href={href} onClick={() => request && ask(request)}>
          <b>{title}</b>
          <span>{text}</span>
          <i>{action}</i>
        </a>
      ))}
    </div>
  );
}
