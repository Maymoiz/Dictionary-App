import React from "react";

function Words({ label, words, onSearch }) {
  if (!words || words.length === 0) return null;
  return (
    <div className="words">
      <span className="words-label">{label}</span>
      {words.slice(0, 6).map((w) => (
        <button key={w} className="chip small" onClick={() => onSearch(w)}>
          {w}
        </button>
      ))}
    </div>
  );
}

export default function Definition({ definition, onSearch }) {
  return (
    <div className="Definition">
      <p className="def-text">{definition.definition}</p>
      {definition.example && <q className="example">{definition.example}</q>}
      <Words label="Synonyms" words={definition.synonyms} onSearch={onSearch} />
      <Words label="Antonyms" words={definition.antonyms} onSearch={onSearch} />
    </div>
  );
}