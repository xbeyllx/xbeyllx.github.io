import { useCallback, useEffect, useRef, useState } from 'react';

// How far (px) a mouse drag must move before it changes the photo.
const DRAG_THRESHOLD = 50;

function usePrefersReducedMotion() {
  const query = '(prefers-reduced-motion: reduce)';
  const [reduced, setReduced] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = (e) => setReduced(e.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);
  return reduced;
}

// A slideshow that pans to the next photo on its own every `interval` ms.
// People can also pan by hand: swipe (touch), trackpad scroll, mouse drag,
// arrow keys, or the prev/next buttons and dots. Auto-panning pauses while
// the pointer or keyboard focus is on it, and the timer restarts after any
// manual pan. It doesn't auto-pan for visitors who prefer reduced motion.
export default function PhotoCarousel({ photos, interval = 4000 }) {
  const trackRef = useRef(null);
  const dragRef = useRef(null);
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  // Keyboard focus only: a mouse click shouldn't leave it paused after the pointer leaves.
  const [focused, setFocused] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [dragging, setDragging] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  const count = photos.length;
  const autoPlaying = count > 1 && !reducedMotion && !userPaused;

  const goTo = useCallback(
    (i) => {
      const track = trackRef.current;
      if (!track || count === 0) return;
      const target = ((i % count) + count) % count; // wrap around both ends
      track.scrollTo({
        left: target * track.clientWidth,
        behavior: reducedMotion ? 'auto' : 'smooth',
      });
    },
    [count, reducedMotion]
  );

  // Auto-pan. Depends on `index`, so any manual pan restarts the countdown.
  useEffect(() => {
    if (!autoPlaying || hovered || focused || dragging) return;
    const id = setTimeout(() => goTo(index + 1), interval);
    return () => clearTimeout(id);
  }, [autoPlaying, hovered, focused, dragging, index, interval, goTo]);

  // The scroll position is the source of truth, so every way of panning
  // (buttons, swipe, trackpad, drag) keeps the dots in sync.
  const onScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    setIndex(Math.round(track.scrollLeft / track.clientWidth));
  };

  // Mouse drag panning (touch and trackpads already pan natively).
  const onPointerDown = (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    const track = trackRef.current;
    dragRef.current = { startX: e.clientX, startScroll: track.scrollLeft, startIndex: index };
    track.setPointerCapture(e.pointerId);
    setDragging(true);
  };

  const onPointerMove = (e) => {
    if (!dragRef.current) return;
    trackRef.current.scrollLeft = dragRef.current.startScroll - (e.clientX - dragRef.current.startX);
  };

  const endDrag = (e) => {
    if (!dragRef.current) return;
    const { startX, startIndex } = dragRef.current;
    const dx = e.clientX - startX;
    dragRef.current = null;
    setDragging(false);
    let target = startIndex;
    if (dx <= -DRAG_THRESHOLD) target = Math.min(startIndex + 1, count - 1);
    if (dx >= DRAG_THRESHOLD) target = Math.max(startIndex - 1, 0);
    // Wait a frame so scroll-snap is back on before the smooth scroll starts.
    requestAnimationFrame(() => goTo(target));
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goTo(index + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goTo(index - 1);
    }
  };

  if (count === 0) return null;

  return (
    <div
      className="carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label="Photos of me"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={(e) => setFocused(e.target.matches(':focus-visible'))}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
      }}
    >
      <div
        ref={trackRef}
        className={`carousel-track ${dragging ? 'dragging' : ''}`}
        tabIndex={0}
        aria-live={autoPlaying ? 'off' : 'polite'}
        onScroll={onScroll}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        {photos.map((photo, i) => (
          <figure
            key={photo.src}
            className="carousel-slide"
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}`}
          >
            <img src={photo.src} alt={photo.alt ?? ''} draggable="false" loading={i === 0 ? 'eager' : 'lazy'} />
            {photo.caption && <figcaption>{photo.caption}</figcaption>}
          </figure>
        ))}
      </div>

      {count > 1 && (
        <div className="carousel-controls">
          <button type="button" className="carousel-btn" onClick={() => goTo(index - 1)} aria-label="Previous photo">
            ‹
          </button>

          <div className="carousel-dots">
            {photos.map((photo, i) => (
              <button
                key={photo.src}
                type="button"
                className={`carousel-dot ${i === index ? 'active' : ''}`}
                aria-label={`Show photo ${i + 1}`}
                aria-current={i === index}
                onClick={() => goTo(i)}
              />
            ))}
          </div>

          {!reducedMotion && (
            <button
              type="button"
              className="carousel-btn"
              onClick={() => setUserPaused((p) => !p)}
              aria-label={userPaused ? 'Play slideshow' : 'Pause slideshow'}
            >
              {userPaused ? '▶' : '❚❚'}
            </button>
          )}

          <button type="button" className="carousel-btn" onClick={() => goTo(index + 1)} aria-label="Next photo">
            ›
          </button>
        </div>
      )}
    </div>
  );
}
