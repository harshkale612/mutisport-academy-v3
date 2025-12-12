import React from "react";
import { motion } from "framer-motion";
import { useTheme } from "../contexts/ThemeContext.jsx";

const themes = [
  { id: "theme-light", label: "Light" },
  { id: "theme-dark", label: "Dark" },
  { id: "theme-vibrant", label: "Vibrant" },
];

export default function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  return (
    <div className="fixed right-4 bottom-4 z-40">
      <div className="glass gradient-border px-3 py-2 flex items-center gap-2">
        {themes.map((t) => (
          <motion.button
            key={t.id}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setTheme(t.id)}
            className={`px-3 py-1 rounded-xl text-sm ${theme === t.id ? "btn" : "btn-ghost"}`}
          >
            {t.label}
          </motion.button>
        ))}
      </div>
    </div>
  );
}

