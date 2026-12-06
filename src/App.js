import { useEffect, useState } from "react";
import "./App.css";
import Dictionary from "./Dictionary";

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("theme")) || "light";
    } catch {
      return "light";
    }
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", JSON.stringify(theme));
  }, [theme]);

  return (
    <div className="app">
      <header>
        <h1>Dictionary<span>.</span></h1>
        <button
          className="icon-btn"
          aria-label="Toggle dark mode"
          onClick={() => setTheme(theme === "light" ? "dark" : "light")}
        >
          {theme === "light" ? "🌙" : "☀️"}
        </button>
      </header>

      <main>
        <Dictionary defaultkeyword="sunset" />
      </main>

      <footer className="footer">
        Coded by{" "}
        <a href="https://react-dictionary-ap.netlify.app/">Moisha 💕</a>
        {" · "}learned with SheCodes
      </footer>
    </div>
  );
}