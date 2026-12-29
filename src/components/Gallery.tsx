import { useState } from 'react';
import { X } from 'lucide-react';
import { FALLBACK_CAFE_IMAGE, GALLERY_IMAGES } from '../data/menuData.ts';
import type { GalleryImage } from '../types/index.ts';

export const Gallery = () => {
  const [activeImage, setActiveImage] = useState<GalleryImage | null>(null);

  return (
    <section id="gallery" className="section-padding gallery">
      <div className="container">
        <div className="section-header section-header--center">
          <span className="section-eyebrow">Visual Atmosphere</span>
          <h2 className="section-title">Inside the Highway Sanctuary</h2>
          <p className="section-subtitle">
            Warm teak timber, sunlit glass verandas, freshly pulled espresso
            crema, and plates straight from our stone deck oven.
          </p>
        </div>

        <div className="gallery__grid">
          {GALLERY_IMAGES.map((item) => {
            const layoutClass =
              item.layout === 'tall'
                ? 'gallery__item--tall'
                : item.layout === 'wide'
                  ? 'gallery__item--wide'
                  : '';

            return (
              <button
                key={item.id}
                type="button"
                className={`gallery__item ${layoutClass}`}
                onClick={() => setActiveImage(item)}
                aria-label={`View ${item.title} in lightbox`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="gallery__img"
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_CAFE_IMAGE;
                  }}
                />
                <div className="gallery__caption">
                  <span className="gallery__caption-tag">{item.tag}</span>
                  <span className="gallery__caption-title">{item.title}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {activeImage && (
        <div
          className="modal-backdrop"
          onClick={() => setActiveImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeImage.title}
        >
          <div
            className="lightbox-card"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activeImage.image}
              alt={activeImage.title}
              className="lightbox-card__img"
              onError={(e) => {
                e.currentTarget.src = FALLBACK_CAFE_IMAGE;
              }}
            />
            <div className="lightbox-card__bar">
              <div>
                <span
                  style={{
                    fontSize: '0.74rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.16em',
                    color: 'var(--gold)',
                    display: 'block',
                  }}
                >
                  {activeImage.tag}
                </span>
                <h3 style={{ fontSize: '1.3rem', color: '#fffaf3' }}>
                  {activeImage.title}
                </h3>
              </div>

              <button
                type="button"
                className="icon-close"
                style={{
                  borderColor: 'rgba(246, 239, 230, 0.35)',
                  color: 'var(--text-light)',
                }}
                onClick={() => setActiveImage(null)}
                aria-label="Close image preview"
              >
                <X size={18} />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
