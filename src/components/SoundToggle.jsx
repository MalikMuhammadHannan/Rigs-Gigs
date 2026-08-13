import clsx from "clsx";
import { FaVolumeMute, FaVolumeUp } from "react-icons/fa";

import { useSound } from "../context/SoundContext";

const SoundToggle = () => {
  const { muted, toggleMute } = useSound();

  return (
    <button
      onClick={toggleMute}
      aria-label={muted ? "Unmute ambient sound" : "Mute ambient sound"}
      className={clsx(
        "fixed bottom-6 right-6 z-[60] flex size-12 items-center justify-center rounded-full border transition-all duration-300 ease-[cubic-bezier(0.65,0.05,0.36,1)]",
        muted
          ? "border-white/20 bg-black/70 text-white/70 hover:border-yellow-300 hover:text-yellow-300"
          : "border-yellow-300 bg-black/70 text-yellow-300 shadow-[0_0_18px_rgba(255,210,0,0.55)]"
      )}
    >
      {muted ? <FaVolumeMute size={16} /> : <FaVolumeUp size={16} />}
    </button>
  );
};

export default SoundToggle;
