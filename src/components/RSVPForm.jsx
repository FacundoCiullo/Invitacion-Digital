import React, { useState } from "react";

// Este formulario por defecto hace un "fake submit" y muestra confirmación local.
// Cambialo por integration con Firebase / EmailJS si querés persistir respuestas.
export default function RSVPForm() {
  const [form, setForm] = useState({ name: "", guests: "0", menu: "", message: "" });
  const [sent, setSent] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const onSubmit = (e) => {
    e.preventDefault();
    // AQUÍ podrías agregar fetch a tu backend o firebase
    console.log("RSVP enviado:", form);
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <form className="rsvp-form" onSubmit={onSubmit}>
      <label>Nombre*</label>
      <input name="name" value={form.name} onChange={onChange} required />

      <label>Acompañantes</label>
      <select name="guests" value={form.guests} onChange={onChange}>
        <option value="0">0</option>
        <option value="1">1</option>
        <option value="2">2</option>
      </select>

      <label>Preferencia de menú (opcional)</label>
      <input name="menu" value={form.menu} onChange={onChange} />

      <label>Mensaje / nota</label>
      <textarea name="message" value={form.message} onChange={onChange} rows="3" />

      <div className="form-actions">
        <button className="btn primary" type="submit">Enviar</button>
        {sent && <span className="sent">¡Confirmación recibida! ❤️</span>}
      </div>
    </form>
  );
}
