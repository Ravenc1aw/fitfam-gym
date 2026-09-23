import { Link } from 'react-router-dom';
import { galleryItems } from '../data/content.js';

const PREVIEW_COUNT = 2;

export default function GalleryPreview() {
  const preview = galleryItems.slice(0, PREVIEW_COUNT);

  return (
    <>
      <div className="gallery-preview">
        {preview.map((item) => (
          <figure className="g-item" key={item.src}>
            <img src={item.src} alt={item.alt} loading="lazy" />
          </figure>
        ))}
      </div>

      <div className="gallery-preview-cta">
        <Link to="/gallery" className="btn btn-line">
          Show more
        </Link>
      </div>
    </>
  );
}