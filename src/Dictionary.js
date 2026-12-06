import { useEffect, useRef, useState } from "react";
import Meaning from "./Meaning";
import Phonetic from "./Phonetic";
import WordImages from "./WordImages";

const PEXELS_KEY = process.env.REACT_APP_PEXELS_KEY;
const API = "https://api.dictionaryapi.dev/api/v2/entries/en/";

const load = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
};

export default function Dictionary({ defaultkeyword = "" }) {
  const [query, setQuery] = useState("");
  const [entry, setEntry] = useState(null);
  const [status, setStatus] = useState("idle"); // idle | loading | error | done
  const [images, setImages] = useState([]);
  const [recent, setRecent] = useState(() => load("recent", []));
  const inputRef = useRef(null);

  useEffect(() => {
    if (defaultkeyword) search(defaultkeyword);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "/" && document.activeElement !== inputRef.current) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  async function fetchImages(term) {
    if (!PEXELS_KEY) return setImages([]);
    try {
      const res = await fetch(
        `https://api.pexels.com/v1/search?query=${encodeURIComponent(term)}&per_page=6`,
        { headers: { Authorization: PEXELS_KEY } }
      );
      const data = await res.json();
      setImages(data.photos || []);
    } catch {
      setImages([]);
    }
  }

  async function search(word) {
    const term = word.trim().toLowerCase();
    if (!term) return;
    setQuery(term);
    setStatus("loading");
    setImages([]);
    try {
      const res = await fetch(API + encodeURIComponent(term));
      if (!res.ok) throw new Error("not found");
      const [data] = await res.json();
      setEntry(data);
      setStatus("done");
      fetchImages(term);
      const next = [term, ...recent.filter((w) => w !== term)].slice(0, 8);
      setRecent(next);
      localStorage.setItem("recent", JSON.stringify(next));
    } catch {
      setEntry(null);
      setStatus("error");
    }
  }

  const phonetic =
    entry?.phonetic || entry?.phonetics?.find((p) => p.text)?.text;
  const audio = entry?.phonetics?.find((p) => p.audio)?.audio;

  return (
    <div>
      <form
        className="search"
        onSubmit={(e) => {
          e.preventDefault();
          search(query);
        }}
      >
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search a word…  ( press / )"
          aria-label="Search a word"
          autoFocus
        />
        <button type="submit">Search</button>
      </form>

      {recent.length > 0 && (
        <div className="chips">
          {recent.map((w) => (
            <button key={w} className="chip" onClick={() => search(w)}>
              {w}
            </button>
          ))}
          <button
            className="chip clear"
            onClick={() => {
              setRecent([]);
              localStorage.removeItem("recent");
            }}
          >
            Clear
          </button>
        </div>
      )}

      {status === "idle" && (
        <p className="hint">Look up any English word to see meanings, examples and synonyms.</p>
      )}

      {status === "loading" && (
        <div className="card skeleton" aria-busy="true">
          <div /><div /><div />
        </div>
      )}

      {status === "error" && (
        <div className="card empty">
          <h2>No results for “{query}”</h2>
          <p>Check the spelling or try a different word.</p>
        </div>
      )}

      {status === "done" && entry && (
        <article className="card">
          <h2 className="word">{entry.word}</h2>
          <Phonetic phonetic={phonetic} audio={audio} />

          {entry.meanings.map((m) => (
            <Meaning key={m.partOfSpeech} meaning={m} onSearch={search} />
          ))}
          <WordImages images={images} />
        </article>
      )}
    </div>
  );
}