import React, { useState, useRef } from "react";
import "./styles/audioWidget.css";
import song from "../assets/audio/song.mp3";
import { FaPlay } from "react-icons/fa6";
import { FaRegStopCircle } from "react-icons/fa";

export default function AudioWidget() {
  const [open, setOpen] = useState(false);
  const audioRef = useRef(null);

  const togglePanel = () => {
    const newState = !open;
    setOpen(newState);

    // Autoplay suave solo cuando se abre
    if (newState) {
      setTimeout(() => {
        if (audioRef.current) audioRef.current.play().catch(() => {});
      }, 250); // Espera a la animación del slide
    } else {
      if (audioRef.current) audioRef.current.pause();
    }
  };

  return (
    <div className={`audio-widget ${open ? "open" : ""}`}>
      <button className="audio-toggle" onClick={togglePanel}>
        {open ? <FaRegStopCircle /> : <FaPlay />}
      </button>

      <div className="audio-panel">
        <audio ref={audioRef} controls>
          <source src={song} type="audio/mp3" />
        </audio>
      </div>
    </div>
  );
}