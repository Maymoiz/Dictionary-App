import React, { useRef } from "react";

export default function Phonetic({ phonetic, audio }) {
  const player = useRef(null);
  if (!phonetic && !audio) return null;

  // the API usually returns text already wrapped in slashes; normalise it
  const text = phonetic ? phonetic.replace(/^\/|\/$/g, "") : "";

  return (
    <div className="Phonetic">
      {text && <span className="phonetic">/{text}/</span>}
      {audio && (
        <>
          <button
            className="play"
            aria-label="Play pronunciation"
            onClick={() => {
              player.current.currentTime = 0;
              player.current.play();
            }}
          >
            ▶
          </button>
          <audio ref={player} src={audio} preload="none" />
        </>
      )}
    </div>
  );
}