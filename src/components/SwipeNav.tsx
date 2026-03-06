import { Haptics, ImpactStyle } from '@capacitor/haptics';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function SwipeNav() {
  const navigate = useNavigate();
  const [active, setActive] = useState(false);
  const [dir, setDir] = useState<'left' | 'right'>('right');

  useEffect(() => {
    let startX = 0;
    let startY = 0;
    let tracking = false;
    let allowedBack = false;
    let allowedFwd = false;
    let thresholdHit = false;

    const setProgress = (p: number) => {
      const clamped = Math.max(0, Math.min(1, p));
      document.documentElement.style.setProperty('--swipe-progress', String(clamped));
    };

    const canGoBack = () => {
      const s = (window.history.state as { idx?: number }) || {};
      const idx = typeof s.idx === 'number' ? s.idx : 0;
      return idx > 0;
    };

    const canGoForward = () => {
      const s = (window.history.state as { idx?: number }) || {};
      const idx = typeof s.idx === 'number' ? s.idx : 0;
      const len = typeof window.history.length === 'number' ? window.history.length : 0;
      return idx < len - 1;
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        const t = e.touches[0];
        startX = t.clientX;
        startY = t.clientY;
        tracking = true;
        thresholdHit = false;
        setActive(true);
        setProgress(0);
        setDir('right');
        allowedBack = canGoBack();
        allowedFwd = canGoForward();
        if (allowedBack || allowedFwd) Haptics.selectionStart();
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!tracking) return;
      const t = e.touches[0];
      const dx = t.clientX - startX;
      const dy = t.clientY - startY;

      if (Math.abs(dy) > 60) {
        setActive(false);
        setProgress(0);
        return;
      }

      setDir(dx >= 0 ? 'right' : 'left');
      const progress = Math.min(1, Math.abs(dx) / 160);
      setProgress(progress);

      const allowed = dx >= 0 ? allowedBack : allowedFwd;
      if (allowed) {
        Haptics.selectionChanged();
        if (!thresholdHit && Math.abs(dx) > 80) {
          thresholdHit = true;
          Haptics.impact({ style: ImpactStyle.Light });
        }
      }
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (!tracking) return;
      tracking = false;
      setActive(false);
      setProgress(0);
      if (allowedBack || allowedFwd) Haptics.selectionEnd();

      const t = e.changedTouches[0];
      const dx = t.clientX - startX;
      const dy = t.clientY - startY;

      if (Math.abs(dx) > 80 && Math.abs(dy) < 60) {
        if (dx > 0 && allowedBack) navigate(-1);
        else if (dx < 0 && allowedFwd) navigate(1);
      }
    };

    document.addEventListener('touchstart', onTouchStart, { passive: true });
    document.addEventListener('touchmove', onTouchMove, { passive: true });
    document.addEventListener('touchend', onTouchEnd, { passive: true });

    return () => {
      document.removeEventListener('touchstart', onTouchStart as EventListener);
      document.removeEventListener('touchmove', onTouchMove as EventListener);
      document.removeEventListener('touchend', onTouchEnd as EventListener);
    };
  }, [navigate]);

  return <div className={`swipe-indicator ${active ? 'active' : ''} ${dir}`} />;
}
