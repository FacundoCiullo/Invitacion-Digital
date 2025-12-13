import React from "react";
import Countdown from "../components/Countdown";
import { Link } from "react-router-dom";
import "../styles/home.css";


import Portada from "../assets/photos/novios-juntos.webp";

const EVENT_DATE = new Date("2026-07-20T17:00:00");

export default function Home() {
  return (
    <section className="home-container">

      {/* Portada */}
      <div className="hero-image">
        <img src={Portada} alt="portada" />

        <div className="hero-content">
          <h1 className="hero-names">Julia & Facundo</h1>
          <p className="hero-sub">Nuestra Boda</p>

          <span className="arrow-down">▼</span>
        </div>
      </div>


      {/* Invitación */}
      <h2 className="invite-title">¡Estás invitado!</h2>
      <p className="invite-text">
        Queremos que seas parte de este momento tan especial para nosotros.
      </p>

      {/* Fecha */}
      <div className="date-section">
        <span className="date-month">Sabado</span>
        <span className="date-day">27</span>
        <span className="date-year">May 2026</span>
      </div>
      
      {/* Countdown */}
      <div className="countdown-section">
        <Countdown date={EVENT_DATE} />
      </div>

      {/* Botones */}
      <div className="actions">
        <Link className="btn primary" to="/rsvp">Confirmar asistencia</Link>
        <Link className="btn ghost" to="/location">Ver ubicación</Link>
      </div>

      <p className="note">Traje sugerido: formal / cocktail</p>

    </section>
  );
}
