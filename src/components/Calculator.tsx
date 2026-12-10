"use client";

import { usePathname } from "next/navigation";
import { createContext, useContext, useState, type ReactNode } from "react";

const MODES = [
  { key: "graphing", label: "Graphing", src: "https://www.desmos.com/calculator" },
  { key: "scientific", label: "Scientific", src: "https://www.desmos.com/scientific" },
] as const;
type Mode = (typeof MODES)[number]["key"];

const CalcContext = createContext<{ open: boolean; toggle: () => void }>({ open: false, toggle: () => {} });
export const useCalculator = () => useContext(CalcContext);

// Pages where you actually work problems; everywhere else the calculator stays out of the way.
const WORK_PAGES = /^\/(units\/\d|diagnostic|practice|rules)/;

// Page shell with a Desmos calculator docked on the right. Opening it narrows the
// page instead of covering it; frames stay mounted once opened so work isn't lost.
export function CalcShell({ children }: { children: ReactNode }) {
  const [isOpen, setOpen] = useState(false);
  const [mode, setMode] = useState<Mode>("graphing");
  const [loaded, setLoaded] = useState<Set<Mode>>(new Set());
  const allowed = WORK_PAGES.test(usePathname());
  const open = isOpen && allowed;

  const show = (m: Mode) => {
    setMode(m);
    setLoaded((s) => new Set(s).add(m));
    setOpen(true);
  };
  const toggle = () => (open ? setOpen(false) : show(mode));

  return (
    <CalcContext.Provider value={{ open, toggle }}>
      <div className={`shell ${open ? "with-calc" : ""}`}>
        <div className="shell-main">{children}</div>
        <aside className="calc-dock" hidden={!open}>
          <div className="calc-bar">
            {MODES.map((m) => (
              <button key={m.key} className={`calc-tab ${mode === m.key ? "on" : ""}`} onClick={() => show(m.key)}>
                {m.label}
              </button>
            ))}
            <button className="calc-close" onClick={() => setOpen(false)}>
              Close ✕
            </button>
          </div>
          <div className="calc-body">
            {MODES.map((m) =>
              loaded.has(m.key) ? (
                <iframe key={m.key} src={m.src} title={`${m.label} calculator`} hidden={mode !== m.key} />
              ) : null,
            )}
          </div>
        </aside>
      </div>
      {allowed && !open && (
        <button className="calc-fab" onClick={toggle}>
          Calculator
        </button>
      )}
    </CalcContext.Provider>
  );
}

// Inline toggle for question cards.
export function CalcButton() {
  const { open, toggle } = useCalculator();
  return (
    <button className="calc-inline" onClick={toggle}>
      {open ? "Hide calculator" : "Calculator"}
    </button>
  );
}
