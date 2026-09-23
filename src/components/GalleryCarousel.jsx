import { useCallback, useEffect, useState } from 'react';
import { galleryItems } from '../data/content.js';

export default function GalleryCarousel() {
  const [index, setIndex] = useState(0);
  const total = galleryItems.length;

  const goPrev = useCallback(() => {
    setIndex((i) => (i - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    setIndex((i) => (i + 1) % total);
  }, [total]);

  const goTo = useCallback((i) => {
    setIndex(i);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [goPrev, goNext]);

  const current = galleryItems[index];

  return (
    <div className="carousel" aria-roledescription="carousel">
      <div className="carousel-stage">
        <button
          type="button"
          className="carousel-arrow carousel-arrow--prev"
          aria-label="Previous image"
          onClick={goPrev}
        >
          ←
        </button>

        <figure className="carousel-slide">
          <img
            key={current.src}
            src={current.src}
            alt={current.alt}
          />
        </figure>

        <button
          type="button"
          className="carousel-arrow carousel-arrow--next"
          aria-label="Next image"
          onClick={goNext}
        >
          →
        </button>

        <div className="carousel-counter" aria-hidden="true">
          {index + 1} / {total}
        </div>
      </div>

      <div className="carousel-dots" role="tablist" aria-label="Gallery navigation">
        {galleryItems.map((item, i) => (
          <button
            key={item.src}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-label={`Go to image ${i + 1}`}
            className={`carousel-dot${i === index ? ' is-active' : ''}`}
            onClick={() => goTo(i)}
          />
        ))}
      </div>
    </div>
  );
}