import React from "react";
import Definition from "./Definition";

function Chips({ label, words, onSearch }) {
  if (!words || words.length === 0) return null;
  return (
    <div className="chips">
      <span className="words-label">{label}</span>
      {words.slice(0, 8).map((w) => (
        <button key={w} className="chip" onClick={() => onSearch(w)}>
          {w}
        </button>
      ))}
    </div>
  );
}

export default function Meaning({ meaning, onSearch }) {
  return (
    <section className="Meaning">
      <h3>{meaning.partOfSpeech}</h3>
      <ol>
        {meaning.definitions.slice(0, 4).map((d, i) => (
          <li key={i}>
            <Definition definition={d} onSearch={onSearch} />
          </li>
        ))}
      </ol>
      <Chips label="Synonyms" words={meaning.synonyms} onSearch={onSearch} />
      <Chips label="Antonyms" words={meaning.antonyms} onSearch={onSearch} />
    </section>
  );
}