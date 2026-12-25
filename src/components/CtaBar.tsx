import { useEffect, useState } from 'react';
import { useText } from '../locales';
import { ButtonLink } from './ui';

/** Barre fixe : elle arrive après la bannière et s'efface devant le formulaire. */
export function CtaBar() {
  const { ctaBar, nav } = useText();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => {
      const contact = document.getElementById('contact');
      const beforeContact = !contact || contact.getBoundingClientRect().top > window.innerHeight;
      setVisible(window.scrollY > window.innerHeight * 0.6 && beforeContact);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <div className={visible ? 'cta-bar is-on' : 'cta-bar'}>
      <div className="cta-bar-in">
        <p>
          <b>{ctaBar.title}</b> <span>{ctaBar.text}</span>
        </p>
        <ButtonLink href="#contact">{nav.start}</ButtonLink>
      </div>
    </div>
  );
}
