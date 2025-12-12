import { useState } from "react";

const themes = {
  light: "bg-white text-black",
  romantic: "bg-[#FFF5F7] text-[#8B4C60]",
  dark: "bg-[#1A1A1A] text-white",
};

export default function ThemeSwitcher({ children }) {
  const [theme, setTheme] = useState("romantic");

  return (
    <div className={themes[theme]}>
      <div className="fixed top-4 right-4 bg-white/70 backdrop-blur px-3 py-2 rounded shadow">
        <select
          className="border p-1 text-sm"
          value={theme}
          onChange={(e) => setTheme(e.target.value)}
        >
          <option value="light">Claro</option>
          <option value="romantic">Romántico</option>
          <option value="dark">Oscuro</option>
        </select>
      </div>

      {children}
    </div>
  );
}