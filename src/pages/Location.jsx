import React from "react";
import MapSection from "../components/MapSection";

export default function Location() {
  return (
    <section className="container section-card">
      <h2>Ubicación</h2>
      <p className="section-sub">Cómo llegar y opciones de transporte.</p>

      <MapSection />

      <div className="location-info">
        <h3>Detalles</h3>
        <p>Dirección: Av. Ejemplo 123, Ciudad</p>
        <p>Hay estacionamiento en el lugar y servicio de valet.</p>
        <a className="btn ghost" href="https://www.google.com/maps" target="_blank" rel="noreferrer">Abrir en Google Maps</a>
      </div>
    </section>
  );
}
