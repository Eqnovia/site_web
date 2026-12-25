import { contactSettings } from '../data/contact';
import { useText } from '../locales';

const WA_ICON = (
  <svg viewBox="0 0 32 32" width="22" height="22" aria-hidden="true" fill="currentColor">
    <path d="M16.04 3C9.4 3 4 8.4 4 15.04c0 2.13.56 4.2 1.62 6.03L4 29l8.13-1.58a12 12 0 0 0 3.91.65h.01C22.7 28.07 28.1 22.67 28.1 16.03 28.1 8.4 22.7 3 16.04 3zm0 21.9h-.01c-1.2 0-2.38-.22-3.49-.66l-.25-.1-4.82.94.96-4.7-.16-.26a9.87 9.87 0 0 1-1.52-5.28c0-5.46 4.44-9.9 9.9-9.9 2.65 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c0 5.46-4.45 9.9-9.9 9.9zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35z" />
  </svg>
);

/** Bouton flottant en bas de l'écran : ouvre une conversation WhatsApp. */
export function WhatsAppButton() {
  const { whatsapp } = useText();
  if (!contactSettings.whatsapp) return null;
  const href = `https://wa.me/${contactSettings.whatsapp}?text=${encodeURIComponent(whatsapp.message)}`;
  return (
    <a className="wa-fab" href={href} target="_blank" rel="noopener" aria-label={whatsapp.label} title={whatsapp.label}>
      {WA_ICON}
    </a>
  );
}
