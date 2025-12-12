import React from "react";

export default function MapSection() {
  const embedSrc =
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3282.2168186387754!2d-58.365403824045!3d-34.65184955873773!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bccaf24b8a13df%3A0xffb650e408c79d99!2sMarinos%20Del%20Sur%20%7C%20Eventos!5e0!3m2!1ses!2sar!4v1700000000000!5m2!1ses!2sar";

  return (
    <div className="map-wrap">
      <iframe
        title="mapa-ubicacion-evento"
        src={embedSrc}
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>
    </div>
  );
}