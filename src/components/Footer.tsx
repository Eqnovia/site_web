import { people } from '../data/contact';
import { media } from '../data/media';
import { useText } from '../locales';

export function Footer() {
  const { footer, nav } = useText();
  return (
    <footer className="footer">
      <div className="wrap footer-in">
        <div className="footer-brand">
          <img src={media.logoWhite} alt="Eqnovia" width="600" height="195" loading="lazy" />
          <p>{footer.text}</p>
        </div>
        <div className="footer-cols">
          <nav className="footer-col" aria-label={footer.jobs}>
            <b>{footer.jobs}</b>
            <a href="#solutions">{nav.solutions}</a>
            <a href="#utility">{nav.utility}</a>
            <a href="#electricite">{nav.electricite}</a>
            <a href="#exploitation">{nav.exploitation}</a>
          </nav>
          <div className="footer-col">
            <b>{footer.contact}</b>
            {people.map(({ email }) => (
              <a key={email} href={`mailto:${email}`}>
                {email}
              </a>
            ))}
            <a href="#contact">{nav.start}</a>
          </div>
        </div>
      </div>
      <div className="wrap">
        <div className="footer-base">
          <span>
            © 2026 Eqnovia
          </span>
          <a href="#accueil" onClick={() => window.scrollTo(0, 0)}>
            {footer.top}
          </a>
        </div>
      </div>
    </footer>
  );
}
