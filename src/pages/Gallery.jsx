import GalleryCarousel from '../components/GalleryCarousel.jsx';

export default function Gallery() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <span className="num">GALLERY</span>
          <h1>Inside the fam.</h1>
          <p className="lede">
            A full look at the floor, classes, and members. Use the arrows or
            your keyboard to move through the set.
          </p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <GalleryCarousel />
        </div>
      </section>
    </>
  );
}