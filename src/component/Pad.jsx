import { useEffect } from "react";
import "./Pad.css";

export default function Pad({ id, sound, url, play, setDisplay, children }) {
  const handleKeyDown = (event) => {
    if (event.key.toLowerCase() === children.toLowerCase()) {
      const audio = document.getElementById(children);
      if (audio) {
        audio.currentTime = 0;
        audio.play();
        setDisplay(sound);
      }
    }
  };
  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    // Clean up the event listener when the component unmounts
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [children, sound, setDisplay]);

  return (
    <button
      id={id}
      className="drum-pad"
      onClick={() => {
        play(children);
        setDisplay(sound);
      }}
    >
      {children}
      <audio src={url} className="clip" id={children}></audio>
    </button>
  );
}
