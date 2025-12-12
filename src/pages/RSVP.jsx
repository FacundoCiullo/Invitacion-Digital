import React from "react";
import RSVPForm from "../components/RSVPForm";

export default function RSVP() {
  return (
    <section className="container section-card">
      <h2>Confirmá tu asistencia</h2>
      <p className="section-sub">Nos hace muy felices que vengas. Contanos si traés acompañante.</p>

      <div className="rsvp-grid">
        <div className="rsvp-left">
          <RSVPForm />
        </div>
        <aside className="rsvp-right">
          <h3>Información</h3>
          <ul>
            <li>Fecha: 20 de marzo de 2026</li>
            <li>Lugar: Salón La Toscana</li>
            <li>Horario: 17:00</li>
          </ul>
        </aside>
      </div>
    </section>
  );
}
