const Gallery = ({ images }) => {
  return (
    <section className="panel">
      <h2>Previous Screenshots</h2>
      {images.length === 0 ? (
        <p className="gallery-empty">No screenshots yet. Your captured sites will appear here.</p>
      ) : (
        <div className="gallery-grid">
          {/* Mentor tip: lazy loading keeps page performance smooth as gallery grows. */}
          {images.map((image, index) => (
            <img
              key={`${image}-${index}`}
              className="gallery-image"
              src={image}
              alt={`Screenshot history item ${index + 1}`}
              loading="lazy"
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default Gallery;
