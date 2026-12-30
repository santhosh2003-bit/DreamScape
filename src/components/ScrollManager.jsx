import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Scrolls to #hash targets, or to the top on a new page. Pages that only update the hash to remember
 * a selection navigate with `state: { keepScroll: true }`.
 */
export default function ScrollManager() {
  const { pathname, hash, key, state } = useLocation();
  const lastPath = useRef(null);
  useEffect(() => {
    const newPage = lastPath.current !== pathname;
    const firstLoad = lastPath.current === null;
    lastPath.current = pathname;
    if (state?.keepScroll) return;
    const el = hash && document.getElementById(decodeURIComponent(hash.slice(1)));
    const target = el && (el.closest('[data-hash-root]') ?? el);
    if (target) target.scrollIntoView({ behavior: newPage ? 'instant' : 'auto' });
    else if (newPage && !firstLoad) window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash, key, state]);
  return null;
}
