import { useEffect, useRef, useState } from 'react';
import { reducedMotion } from '../hooks/useMediaQuery';

/** Durée totale : 1 s par ligne, 0,1 s de décalage entre les lignes, 0,267 s avant le retrait du bandeau. */
const revealTime = (lines: number) => 1000 + 267 + (lines - 1) * 100;

/** Découpe le titre selon les retours à la ligne réels du navigateur. */
function splitLines(element: HTMLElement) {
  const node = element.firstChild;
  const text = node?.textContent ?? '';
  if (!node) return [text];
  const lines: string[] = [];
  const range = document.createRange();
  let lastTop: number | null = null;
  for (const word of text.matchAll(/\S+/g)) {
    range.setStart(node, word.index);
    range.setEnd(node, word.index + word[0].length);
    const { top } = range.getBoundingClientRect();
    if (lastTop === null || Math.abs(top - lastTop) > 4) lines.push(word[0]);
    else lines[lines.length - 1] += ` ${word[0]}`;
    lastTop = top;
  }
  return lines;
}

/** Une ligne et son bandeau orange : il découvre le texte, ou repasse dessus (voir animations.css). */
export const WipeLine = ({ text, index }: { text: string; index: number }) => (
  <span className="wipe" style={{ '--line': index } as React.CSSProperties}>
    <span className="wipe-text">{text}</span>
    <span className="wipe-band" aria-hidden="true">
      <span>{text}</span>
    </span>
  </span>
);

/** Titre de section, découvert ligne par ligne quand il arrive à l'écran. */
export function RevealTitle({ children, className = '' }: { children: string; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const [state, setState] = useState<'waiting' | 'done' | string[]>(() => (reducedMotion() ? 'done' : 'waiting'));

  useEffect(() => {
    const title = ref.current;
    if (!title || state !== 'waiting') return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || entry.boundingClientRect.bottom < 0) setState(splitLines(title));
      },
      // Le titre se découvre quand il atteint 70 % de la hauteur de l'écran.
      { rootMargin: '0px 0px -30% 0px' },
    );
    observer.observe(title);
    return () => observer.disconnect();
  }, [state]);

  useEffect(() => {
    if (!Array.isArray(state)) return;
    const timer = setTimeout(() => setState('done'), revealTime(state.length) + 60);
    return () => clearTimeout(timer);
  }, [state]);

  const status = Array.isArray(state) ? 'is-revealing' : state === 'waiting' ? 'is-waiting' : '';
  return (
    <h2 ref={ref} className={`${className} ${status}`.trim() || undefined}>
      {Array.isArray(state) ? state.map((line, index) => <WipeLine key={line} text={line} index={index} />) : children}
    </h2>
  );
}
