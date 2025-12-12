import React from "react";
import PhotoGrid from "../components/PhotoGrid";

export default function GalleryPage() {
  return (
    <section className="container section-card">
      <h2>Galería</h2>
      <p className="section-sub">Algunas fotos nuestras y momentos compartidos.</p>
      <PhotoGrid />
    </section>
  );
}
