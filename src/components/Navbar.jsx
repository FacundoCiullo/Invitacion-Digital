import { Link } from "react-router-dom";
import { BiMenu, BiMenuAltRight } from "react-icons/bi";
import { useState, useEffect } from "react";
import "../styles/navbar.css";

import AudioWidget from "../components/AudioWidget";


export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header className={scrolled ? "scrolled" : ""}>
        <div className="navbar-container">
          <div className="logo">      <AudioWidget /></div>

        <ul className="nav-links">
          <li><Link to="/">Inicio</Link></li>
          <li><Link to="/galeria">Galería</Link></li>
          <li><Link to="/rsvp">Confirmación</Link></li>
        </ul>

          <div
            className={`menu-toggle ${open ? "active" : ""}`}
            onClick={() => setOpen(!open)}
          >
            {open ? <BiMenu /> : <BiMenuAltRight /> }
          </div>
        </div>
      </header>

      <div className={`mobile-menu ${open ? "open" : ""}`}>
        <Link to="/" onClick={() => setOpen(false)}>Inicio</Link>
        <Link to="/galeria" onClick={() => setOpen(false)}>Galería</Link>
        <Link to="/rsvp" onClick={() => setOpen(false)}>Confirmación</Link>
      </div>
    </>
  );
}


