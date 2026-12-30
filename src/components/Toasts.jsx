import { useEffect, useRef } from 'react';
import { gsap, motion, useGSAP } from '../lib/motion';
import Icon from './Icon';

function Toast({ toast, onDone }) {
  const ref = useRef(null);
  useGSAP(() => {
    if (motion) gsap.from(ref.current, { y: 20, opacity: 0, duration: 0.4, ease: 'power3.out' });
  });
  useEffect(() => {
    const timer = setTimeout(() => {
      if (motion) gsap.to(ref.current, { y: 10, opacity: 0, duration: 0.3, onComplete: () => onDone(toast.id) });
      else onDone(toast.id);
    }, 3600);
    return () => clearTimeout(timer);
  }, [toast.id, onDone]);
  return (
    <div className="toast" ref={ref}>
      <Icon name={toast.icon} />
      <span>{toast.message}</span>
    </div>
  );
}

export default function Toasts({ toasts, onDone }) {
  return (
    <div className="toasts" role="status">
      {toasts.map((t) => <Toast key={t.id} toast={t} onDone={onDone} />)}
    </div>
  );
}
