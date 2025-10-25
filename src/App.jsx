import { useState } from "react";
import "./App.css";
import Pad from "./component/Pad";

const audioClips = [
  {
    id: "q",
    keyTrigger: "Q",
    sound: "Heater-1",
    url: "https://cdn.freecodecamp.org/curriculum/drum/Heater-1.mp3",
  },
  {
    id: "w",
    keyTrigger: "W",
    sound: "Heater-2",
    url: "https://cdn.freecodecamp.org/curriculum/drum/Heater-2.mp3",
  },
  {
    id: "e",
    keyTrigger: "E",
    sound: "Heater-3",
    url: "https://cdn.freecodecamp.org/curriculum/drum/Heater-3.mp3",
  },
  {
    id: "a",
    keyTrigger: "A",
    sound: "Heater-4",
    url: "https://cdn.freecodecamp.org/curriculum/drum/Heater-4_1.mp3",
  },
  {
    id: "s",
    keyTrigger: "S",
    sound: "Clap",
    url: "https://cdn.freecodecamp.org/curriculum/drum/Heater-6.mp3",
  },
  {
    id: "d",
    keyTrigger: "D",
    sound: "Open-HH",
    url: "https://cdn.freecodecamp.org/curriculum/drum/Dsc_Oh.mp3",
  },
  {
    id: "z",
    keyTrigger: "Z",
    sound: "Kick-n-Hat",
    url: "https://cdn.freecodecamp.org/curriculum/drum/Kick_n_Hat.mp3",
  },
  {
    id: "x",
    keyTrigger: "X",
    sound: "Kick",
    url: "https://cdn.freecodecamp.org/curriculum/drum/RP4_KICK_1.mp3",
  },
  {
    id: "c",
    keyTrigger: "C",
    sound: "Closed-HH",
    url: "https://cdn.freecodecamp.org/curriculum/drum/Cev_H2.mp3",
  },
];
function App() {
  const [sound, setSound] = useState("Sound");

  const play = (key) => {
    const audio = document.getElementById(key);
    audio.curretTime = 0;
    audio.play();
  };

  const setDisplay = (sound) => {
    setSound(sound);
  };

  return (
    <>
      <h1>Drum Machine</h1>
      <div id="drum-machine">
        <div id="pad-bank">
          {audioClips.map((clip) => (
            <Pad
              key={clip.keyTrigger}
              id={clip.id}
              sound={clip.sound}
              url={clip.url}
              play={play}
              setDisplay={setDisplay}
            >
              {clip.keyTrigger}
            </Pad>
          ))}
        </div>
        <p id="display">{sound}</p>
      </div>
    </>
  );
}

export default App;
