import { useState } from "react";

export default function Header() {
  const [isDark, setIsDark] = useState(true);

  const toggleMode = () => setIsDark(!isDark);

  return (
    <div
      style={{
        background: isDark ? "#0a0a0a" : "#f5f5f5",
        padding: "18px 24px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        borderRadius: "8px",
        transition: "background 0.3s",
      }}
    >
      <span
        style={{
          fontSize: "22px",
          fontWeight: 500,
          color: "#ee0000",
          letterSpacing: "0.01em",
        }}
      >
        José Ribamar Alves Ferreira
      </span>

      <button
        onClick={toggleMode}
        style={{
          background: "transparent",
          border: `0.5px solid ${isDark ? "rgba(255,255,255,0.25)" : "rgba(0,0,0,0.2)"}`,
          borderRadius: "20px",
          padding: "6px 14px",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          gap: "6px",
          fontSize: "13px",
          color: isDark ? "rgba(255,255,255,0.75)" : "rgba(0,0,0,0.6)",
          transition: "color 0.2s, border-color 0.2s",
        }}
      >
        <span>{isDark ? "☀" : "☾"}</span>
        <span>{isDark ? "Modo claro" : "Modo escuro"}</span>
      </button>
    </div>
  );
}