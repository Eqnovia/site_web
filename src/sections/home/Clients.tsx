import { Eyebrow, Photo } from '../../components/ui';
import { media } from '../../data/media';
import { useText } from '../../locales';

/** Bandeau défilant. Les logos sont écrits deux fois pour que la boucle soit sans coupure. */
export function Clients() {
  const { home } = useText();
  return (
    <section className="clients">
      <div className="gutter">
        <Eyebrow>{home.clients}</Eyebrow>
      </div>
      <div className="belt">
        <div className="belt-track">
          {media.clients.map(({ name, src }) => (
            <Photo key={name} src={src} alt={name} />
          ))}
          {media.clients.map(({ name, src }) => (
            <Photo key={`${name}-suite`} src={src} alt="" aria-hidden="true" />
          ))}
        </div>
      </div>
    </section>
  );
}
