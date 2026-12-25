import { animate, domAnimation, LazyMotion, MotionConfig, stagger, useInView, type Variants } from 'motion/react';
import { useEffect, useRef, type ReactNode } from 'react';
import { reducedMotion } from '../hooks/useMediaQuery';

const ease = [0.2, 0.7, 0.2, 1] as const;

/** Durée et courbe communes à toutes les arrivées. */
export const pace = { duration: 0.7, ease };

/** Motion (ex-Framer Motion). Les déplacements sont coupés si l'appareil demande moins d'animations. */
export const MotionProvider = ({ children }: { children: ReactNode }) => (
  <LazyMotion features={domAnimation} strict>
    <MotionConfig reducedMotion="user" transition={pace}>
      {children}
    </MotionConfig>
  </LazyMotion>
);

/** À poser sur un élément : il passe une seule fois de « hidden » à « shown », en arrivant à l'écran. */
export const onArrival = {
  initial: 'hidden',
  whileInView: 'shown',
  viewport: { once: true, amount: 0.2 },
} as const;

export const rise: Variants = { hidden: { opacity: 0, y: 40 }, shown: { opacity: 1, y: 0 } };
export const fromLeft: Variants = { hidden: { opacity: 0, x: -56 }, shown: { opacity: 1, x: 0 } };
export const fromRight: Variants = { hidden: { opacity: 0, x: 56 }, shown: { opacity: 1, x: 0 } };

/** Les enfants arrivent l'un après l'autre. */
export const inOrder = (gap = 0.08): Variants => ({
  hidden: {},
  shown: { transition: { delayChildren: stagger(gap) } },
});

/**
 * Se découvre de gauche à droite. À déclencher depuis un parent qui porte onArrival :
 * un élément entièrement masqué n'est jamais vu comme arrivé à l'écran.
 */
export const unfold = (delay = 0): Variants => ({
  hidden: { clipPath: 'inset(-12px 100% -12px -12px)' },
  shown: { clipPath: 'inset(-12px -12px -12px -12px)', transition: { duration: 1.1, ease, delay } },
});

/** Compte de zéro jusqu'aux nombres du texte : « 6,5 MWc + 10 MWh ». */
export function CountUp({ children: text }: { children: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    const element = ref.current;
    if (!element || !inView || reducedMotion()) return;
    const count = animate(0, 1, {
      duration: 1.6,
      ease: 'easeOut',
      onUpdate: (progress) => {
        element.textContent = text.replace(/\d+(?:([.,])(\d+))?/g, (number, mark = '', decimals = '') =>
          (Number(number.replace(',', '.')) * progress).toFixed(decimals.length).replace('.', mark),
        );
      },
    });
    return () => {
      count.stop();
      element.textContent = text;
    };
  }, [inView, text]);

  return <span ref={ref}>{text}</span>;
}
