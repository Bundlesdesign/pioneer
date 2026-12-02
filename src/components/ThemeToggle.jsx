import { useState } from "react";

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(() =>
    document.documentElement.classList.contains("dark"),
  );

  function toggleTheme() {
    const nextTheme = isDark ? "light" : "dark";
    document.documentElement.classList.toggle("dark", nextTheme === "dark");
    try {
      localStorage.setItem("linden-theme", nextTheme);
    } catch (error) {
      console.error("Could not save theme preference.", error);
    }
    setIsDark(nextTheme === "dark");
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      title={`Switch to ${isDark ? "light" : "dark"} mode`}
      style={{
        position: "fixed",
        right: "1.25rem",
        bottom: "1.25rem",
        zIndex: 80,
        display: "grid",
        width: "2.75rem",
        height: "2.75rem",
        placeItems: "center",
        border: "1px solid var(--line, var(--border, rgba(163, 189, 179, .3)))",
        borderRadius: "50%",
        background: "var(--paper, var(--surface, #112722))",
        color: "var(--ink, var(--text, var(--forest, #17372F)))",
        boxShadow: "0 8px 26px -14px rgba(0, 0, 0, .6)",
        cursor: "pointer",
      }}
    >
      {isDark ? (
        <svg
          width="18"
          height="18"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        >
          <circle cx="10" cy="10" r="3.8" />
          <path d="M10 1.6v2.1M10 16.3v2.1M3.4 10H5.5M14.5 10h2.1M4.6 4.6l1.5 1.5M13.9 13.9l1.5 1.5M15.4 4.6l-1.5 1.5M5.6 13.9l-1.5 1.5" />
        </svg>
      ) : (
        <svg
          width="17"
          height="17"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M17.3 11.3A7.6 7.6 0 1 1 8.7 2.7a6.1 6.1 0 0 0 8.6 8.6Z" />
        </svg>
      )}
    </button>
  );
}
