import { useEffect, useRef } from 'react';
import Icon from './Icon';

/** Dialog that stays mounted so its open/close CSS transition can run. */
export default function Modal({ open, onClose, size = '', labelledBy, aside, id, children }) {
  const ref = useRef(null);
  const close = useRef(onClose);
  useEffect(() => { close.current = onClose; });

  useEffect(() => {
    if (!open) return;
    const lastFocus = document.activeElement;
    const onKey = (e) => e.key === 'Escape' && close.current();
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    const timer = setTimeout(() => ref.current?.querySelector('input:not([type=hidden])')?.focus(), 80);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      lastFocus?.focus?.();
    };
  }, [open]);

  return (
    <div
      className={`modal ${open ? 'open' : ''}`} id={id} ref={ref} role="dialog" aria-modal="true" aria-labelledby={labelledBy}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className={`modal-panel ${size}`.trim()}>
        {aside}
        <div className="modal-body">
          <button type="button" className="icon-btn modal-close" aria-label="Close" onClick={onClose}><Icon name="close" /></button>
          {children}
        </div>
      </div>
    </div>
  );
}
