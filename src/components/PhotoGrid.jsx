import React from "react";

// Placeholder de galería local (no uploads). Reemplazá los src con tus imágenes en /assets/photos
const photos = [
  "/assets/photos/1.jpg",
  "/assets/photos/2.jpg",
  "/assets/photos/3.jpg",
  "/assets/photos/4.jpg",
  "/assets/photos/5.jpg",
];

export default function PhotoGrid() {
  return (
    <div className="photo-grid">
      {photos.map((p, i) => (
        <div key={i} className="photo-item">
          <img src={p} alt={`foto-${i}`} loading="lazy" />
        </div>
      ))}
    </div>
  );
}
