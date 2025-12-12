import React, { useEffect, useState } from "react";
import "../styles/countdown.css";

export default function Countdown({ date }) {
  const [time, setTime] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculate = () => {
      const now = new Date();
      const diff = date - now;

      setTime({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };

    calculate(); // primera ejecución inmediata
    const interval = setInterval(calculate, 1000);

    return () => clearInterval(interval);
  }, [date]);

  return (
    <div className="countdown-container">
      <div className="count-item">
        <div className="count-number">{time.days}</div>
        <div className="count-label">DÍAS</div>
      </div>

      <div className="count-item">
        <div className="count-number">{time.hours}</div>
        <div className="count-label">HORAS</div>
      </div>

      <div className="count-item">
        <div className="count-number">{time.minutes}</div>
        <div className="count-label">MINUTOS</div>
      </div>

      <div className="count-item">
        <div className="count-number">{time.seconds}</div>
        <div className="count-label">SEGUNDOS</div>
      </div>
    </div>
  );
}
