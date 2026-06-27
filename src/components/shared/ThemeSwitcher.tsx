"use client";

import {
  createContext,
  useEffect,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type ThemeKey = "green" | "red" | "blue" | "orange" | "cyberpunk";

type ThemeOption = {
  hex: string;
  key: ThemeKey;
  label: string;
  rgb: string;
  textGradient: string;
};

type ThemeContextValue = {
  activeColor: ThemeOption;
  setActiveColor: (key: ThemeKey) => void;
};

const THEME_OPTIONS: ThemeOption[] = [
  {
    key: "green",
    label: "Green",
    hex: "#10b981",
    rgb: "16,185,129",
    textGradient: "linear-gradient(90deg,#10b981,#34d399)",
  },
  {
    key: "red",
    label: "Red",
    hex: "#ef4444",
    rgb: "239,68,68",
    textGradient: "linear-gradient(90deg,#ef4444,#fb7185)",
  },
  {
    key: "blue",
    label: "Blue",
    hex: "#3b82f6",
    rgb: "59,130,246",
    textGradient: "linear-gradient(90deg,#3b82f6,#60a5fa)",
  },
  {
    key: "orange",
    label: "Orange",
    hex: "#f97316",
    rgb: "249,115,22",
    textGradient: "linear-gradient(90deg,#f97316,#fdba74)",
  },
  {
    key: "cyberpunk",
    label: "Cyberpunk",
    hex: "#06b6d4",
    rgb: "6,182,212",
    textGradient: "linear-gradient(90deg,#06b6d4,#d946ef,#eab308,#3b82f6)",
  },
];

export const CYBERPUNK_PALETTE = [
  "#06b6d4",
  "#d946ef",
  "#eab308",
  "#3b82f6",
] as const;

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [activeKey, setActiveKey] = useState<ThemeKey>("green");

  const value = useMemo<ThemeContextValue>(() => {
    const activeColor =
      THEME_OPTIONS.find((option) => option.key === activeKey) ??
      THEME_OPTIONS[0];

    return {
      activeColor,
      setActiveColor: setActiveKey,
    };
  }, [activeKey]);

  useEffect(() => {
    const root = document.documentElement;

    root.style.setProperty("--theme-color", value.activeColor.hex);
    root.style.setProperty("--theme-color-rgb", value.activeColor.rgb);
    root.style.setProperty("--theme-gradient", value.activeColor.textGradient);
    root.style.setProperty(
      "--theme-shadow-color",
      value.activeColor.key === "cyberpunk" ? "#06b6d4" : value.activeColor.hex,
    );
    root.style.setProperty(
      "--theme-shadow-rgb",
      value.activeColor.key === "cyberpunk"
        ? "6,182,212"
        : value.activeColor.rgb,
    );
    root.dataset.theme = value.activeColor.key;
  }, [value.activeColor]);

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme() {
  const value = useContext(ThemeContext);

  if (!value) {
    throw new Error("useTheme must be used within ThemeProvider");
  }

  return value;
}

export default function ThemeSwitcher() {
  const { activeColor, setActiveColor } = useTheme();

  return (
    <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full border border-white/10 bg-zinc-950/45 p-2 shadow-[0_18px_55px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl">
      {THEME_OPTIONS.map((option) => {
        const isActive = option.key === activeColor.key;

        return (
          <button
            aria-label={`Set ${option.label} theme`}
            aria-pressed={isActive}
            className={`relative h-6 w-6 rounded-full border transition-all duration-300 ${
              isActive
                ? "scale-110 border-white/80 shadow-[0_0_18px_currentColor]"
                : "border-white/20 hover:scale-105 hover:border-white/50"
            }`}
            key={option.key}
            onClick={() => setActiveColor(option.key)}
            style={{
              background:
                option.key === "cyberpunk"
                  ? "conic-gradient(from 45deg,#06b6d4,#d946ef,#eab308,#3b82f6,#06b6d4)"
                  : option.hex,
              color: option.hex,
            }}
            type="button"
          >
            <span className="sr-only">{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}
