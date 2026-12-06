import React from "react";

export default function WordImages({ images }) {
  if (!images || images.length === 0) return null;
  return (
    <section className="WordImages">
      <h3>Related images</h3>
      <div className="image-grid">
        {images.map((image) => (
          <img
            key={image.id}
            src={image.src.medium}
            alt={image.alt || "Related to the word"}
            loading="lazy"
          />
        ))}
      </div>
    </section>
  );
}