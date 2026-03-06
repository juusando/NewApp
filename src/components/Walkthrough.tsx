import React, { useState, useCallback, useRef } from 'react';

import SvgIcn from './IconCompo';
import './Walkthrough.scss';
import Buttonz from './Buttonz';

export interface WalkthroughPage {
  title?: string;
  subtitle?: string;
  icon?: string;
  /** Icon name for the content box (e.g. 'tip01'). Omit to show empty box. */
  contentBoxIcon?: string;
  text?: string;
}

interface WalkthroughProps {
  pages: WalkthroughPage[];
  onComplete: () => void;
  onSkip?: () => void;
  startLabel?: string;
  skipLabel?: string;
}

const SWIPE_THRESHOLD = 0.25; // fraction of page width to commit to next/prev

const Walkthrough: React.FC<WalkthroughProps> = ({
  pages,
  onComplete,
  onSkip,
  startLabel = 'START',
  skipLabel = 'Skip',
}) => {
  const [current, setCurrent] = useState(0);
  const [dragOffsetPx, setDragOffsetPx] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const startXRef = useRef(0);

  const isLast = current === pages.length - 1;
  const n = pages.length;

  const pageWidthPx = wrapRef.current?.offsetWidth ?? 0;
  const dragPercent = pageWidthPx > 0 ? (dragOffsetPx / pageWidthPx) * (100 / n) : 0;
  const basePercent = -(current / n) * 100;
  const totalTranslatePercent = basePercent + dragPercent;

  const goNext = useCallback(() => {
    if (isLast) {
      onComplete();
    } else {
      setCurrent((prev) => Math.min(prev + 1, n - 1));
    }
  }, [isLast, onComplete, n]);

  const handleSkip = useCallback(() => {
    if (onSkip) onSkip();
    else onComplete();
  }, [onSkip, onComplete]);

  const onTouchStart = useCallback(
    (e: React.TouchEvent) => {
      if (e.touches.length !== 1) return;
      e.stopPropagation(); // prevent SwipeNav from handling this — avoid closing walkthrough on swipe back
      startXRef.current = e.touches[0].clientX;
      setIsDragging(true);
      setDragOffsetPx(0);
    },
    []
  );

  const onTouchMove = useCallback(
    (e: React.TouchEvent) => {
      if (!isDragging || e.touches.length !== 1) return;
      e.stopPropagation(); // keep gesture for carousel only, don't trigger SwipeNav
      const pageWidth = wrapRef.current?.offsetWidth ?? 1;
      let dx = e.touches[0].clientX - startXRef.current;
      const maxDrag = pageWidth * 0.6;
      if (current <= 0 && dx > 0) dx = Math.min(dx, maxDrag * 0.3);
      if (current >= n - 1 && dx < 0) dx = Math.max(dx, -maxDrag * 0.3);
      dx = Math.max(-maxDrag, Math.min(maxDrag, dx));
      setDragOffsetPx(dx);
    },
    [isDragging, current, n]
  );

  const onTouchEnd = useCallback((e?: React.TouchEvent) => {
    if (!isDragging) return;
    e?.stopPropagation(); // prevent SwipeNav from treating this as back gesture
    setIsDragging(false);
    const pageWidth = wrapRef.current?.offsetWidth ?? 1;
    const threshold = pageWidth * SWIPE_THRESHOLD;
    if (dragOffsetPx < -threshold && current < n - 1) {
      setCurrent((prev) => prev + 1);
      setDragOffsetPx(0);
    } else if (dragOffsetPx > threshold && current > 0) {
      setCurrent((prev) => prev - 1);
      setDragOffsetPx(0);
    } else {
      setDragOffsetPx(0);
    }
  }, [isDragging, dragOffsetPx, current, n]);

  if (!pages.length) return null;

  return (
    <div className="walkthrough">

      <div
        ref={wrapRef}
        className="walkthrough-slide-wrap"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        onTouchCancel={onTouchEnd}
      >
        <div
          className="walkthrough-slide-track"
          style={{
            width: `${n * 100}%`,
            minWidth: `${n * 100}%`,
            transform: `translateX(${totalTranslatePercent}%)`,
            transition: isDragging ? 'none' : 'transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
          }}
        >
          {pages.map((page, index) => (
            <div
              key={index}
              className="walkthrough-slide-page"
              style={{ width: `${100 / n}%`, flexShrink: 0 }}
            >
              {page.icon != null && page.icon !== '' && (
                <div className="walkthrough-icon">
                  <SvgIcn Name={page.icon} className="walkthrough-svg" />
                </div>
              )}
              {page.title != null && page.title !== '' && (
                <h2 className="walkthrough-title">{page.title}</h2>
              )}
              {page.subtitle != null && page.subtitle !== '' && (
                <p className="walkthrough-subtitle">{page.subtitle}</p>
              )}
              <div className="walkthrough-content-box" aria-hidden>
                {page.contentBoxIcon != null && page.contentBoxIcon !== '' && (
                  <SvgIcn Name={page.contentBoxIcon} className="walkthrough-content-box-icon" />
                )}
              </div>
              {page.text != null && page.text !== '' && (
                <p className="walkthrough-text">{page.text}</p>
              )}
            </div>
          ))}
        </div>
      </div>


      {!isLast && (
        <div className="walkthrough-pagination">
          {pages.map((_, index) => (
            <button
              key={index}
              type="button"
              className={`walkthrough-dot ${index === current ? 'active' : ''}`}
              onClick={() => setCurrent(index)}
              aria-label={`Page ${index + 1}`}
              aria-current={index === current ? 'true' : undefined}
            />
          ))}
        </div>
      )}
      {!isLast && (
        <Buttonz type="button" className="walkthrough-skip" onClick={handleSkip} aria-label={skipLabel}>
          {skipLabel}
        </Buttonz>
      )}
      {isLast && (
        <Buttonz
          type="button"
          className="walkthrough-btn walkthrough-btn-start"
          onClick={goNext}
        >
          {startLabel}
        </Buttonz>
      )}
    </div>
  );
};

export default Walkthrough;
