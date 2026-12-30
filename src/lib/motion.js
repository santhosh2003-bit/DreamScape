import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flip } from 'gsap/Flip';
import { SplitText } from 'gsap/SplitText';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP, ScrollTrigger, Flip, SplitText, DrawSVGPlugin);
gsap.config({ nullTargetWarn: false });

export const motion = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export { gsap, ScrollTrigger, SplitText, useGSAP };

/** Returns a ref for a page's <main>: every [data-reveal] element inside it fades in on scroll. */
export function useReveal() {
  const ref = useRef(null);
  useGSAP(
    () => {
      if (!motion) return;
      const items = gsap.utils.toArray('[data-reveal]', ref.current);
      if (items.length) {
        gsap.set(items, { y: 28, opacity: 0 });
        ScrollTrigger.batch(items, {
          start: 'top 88%',
          once: true,
          onEnter: (batch) => {
            batch.forEach((el) => el.classList.add('gsap-anim'));
            gsap.to(batch, {
              y: 0, opacity: 1, duration: 0.8, stagger: 0.08, ease: 'power3.out', clearProps: 'transform,opacity',
              onComplete: () => batch.forEach((el) => el.classList.remove('gsap-anim')),
            });
          },
        });
      }
      // Late web fonts change the layout, so trigger positions need measuring again.
      let live = true;
      document.fonts?.ready.then(() => live && ScrollTrigger.refresh());
      return () => { live = false; };
    },
    { scope: ref },
  );
  return ref;
}

/** Fades an element in whenever `dep` changes (not on first render). */
export function useFadeOnChange(dep) {
  const ref = useRef(null);
  const last = useRef(dep);
  useGSAP(
    () => {
      if (last.current === dep) return;
      last.current = dep;
      if (motion) gsap.fromTo(ref.current, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out', clearProps: 'all' });
    },
    { dependencies: [dep] },
  );
  return ref;
}

/**
 * Animates a keyed list when it is filtered or re-ordered. Call `capture()` just before the state update.
 * Children need a stable `data-flip-id`.
 */
export function useFlipList() {
  const ref = useRef(null);
  const state = useRef(null);
  const running = useRef(null);

  const settle = () => {
    running.current?.progress(1).kill();
    running.current = null;
    if (!ref.current) return;
    gsap.killTweensOf(ref.current.children);
    gsap.set(ref.current.children, { clearProps: 'all' });
  };
  const capture = () => {
    if (!motion || !ref.current) return;
    settle();
    state.current = Flip.getState(ref.current.children);
  };
  useLayoutEffect(() => {
    if (!state.current) return;
    const from = state.current;
    state.current = null;
    running.current = Flip.from(from, {
      targets: ref.current.children,
      duration: 0.5,
      ease: 'power3.inOut',
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.4, clearProps: 'all' }),
      onComplete: settle,
    });
  });
  useLayoutEffect(() => () => { running.current?.kill(); }, []);
  return [ref, capture];
}
