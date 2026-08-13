import { createContext, useContext, useRef, useState } from "react";

const SoundContext = createContext(null);

const CLICK_SRC = "/assets/sounds/click.mp3";
const AMBIENT_SRC = "/assets/sounds/ambient-loop.mp3";

export const SoundProvider = ({ children }) => {
  const [muted, setMuted] = useState(true);
  const ambientRef = useRef(null);

  const playClick = () => {
    if (muted) return;
    const click = new Audio(CLICK_SRC);
    click.volume = 0.5;
    click.play().catch(() => {});
  };

  const toggleMute = () => {
    setMuted((prev) => {
      const next = !prev;
      const ambient = ambientRef.current;
      if (ambient) {
        if (next) {
          ambient.pause();
        } else {
          ambient.volume = 0.18;
          ambient.play().catch(() => {});
        }
      }
      return next;
    });
  };

  return (
    <SoundContext.Provider value={{ muted, toggleMute, playClick }}>
      {children}
      <audio ref={ambientRef} src={AMBIENT_SRC} loop preload="none" />
    </SoundContext.Provider>
  );
};

export const useSound = () => {
  const ctx = useContext(SoundContext);
  if (!ctx) throw new Error("useSound must be used within a SoundProvider");
  return ctx;
};

export default SoundContext;
