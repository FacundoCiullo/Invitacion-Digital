import { Link } from "react-router-dom";
import { BiMenu, BiMenuAltRight } from "react-icons/bi";
import { useState, useEffect } from "react";
import "./styles/navbar.css";

import AudioWidget from "../components/AudioWidget";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* NAVBAR */}
      <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
        <div className="navbar-container">
          <div className="logo">
            <AudioWidget />
          </div>

          <ul className="nav-links">
            <li><Link to="/">Inicio</Link></li>
            <li><Link to="/galeria">Galería</Link></li>
            <li><Link to="/rsvp">Confirmación</Link></li>
          </ul>

          <button
            className="menu-toggle"
            onClick={() => setOpen(!open)}
            aria-label="Abrir menú"
          >
            {open ? <BiMenu /> : <BiMenuAltRight />}
          </button>
        </div>
      </header>

      {/* MOBILE MENU */}
      <nav
        className={`mobile-menu ${
          open ? "open" : ""
        } ${scrolled ? "scrolled" : ""}`}
      >
        <Link to="/" onClick={() => setOpen(false)}>Inicio</Link>
        <Link to="/galeria" onClick={() => setOpen(false)}>Galería</Link>
        <Link to="/rsvp" onClick={() => setOpen(false)}>Confirmación</Link>
      </nav>
    </>
  );
}
