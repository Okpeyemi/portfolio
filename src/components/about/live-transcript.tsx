"use client";

import { RepeatIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useEffect, useState } from "react";

/** Délai entre deux mots, en millisecondes. */
const WORD_PAUSE = 230;

/**
 * Une phrase qui s'écrit mot à mot, comme la transcription en direct d'une
 * voix : un clin d'œil à la reconnaissance vocale. Le dernier mot arrivé
 * reste pâle un instant, comme une hypothèse, avant d'être confirmé.
 */
export function LiveTranscript({ text }: { text: string }) {
  const words = text.split(" ");
  const [shown, setShown] = useState(0);
  const [run, setRun] = useState(0);
  const listening = shown < words.length;

  useEffect(() => {
    let count = 0;
    let timer = 0;
    const next = () => {
      count += 1;
      setShown(count);
      if (count < words.length) {
        timer = window.setTimeout(next, WORD_PAUSE + Math.random() * 160);
      }
    };
    // Un court silence avant le premier mot.
    timer = window.setTimeout(next, run === 0 ? 1100 : 350);
    return () => window.clearTimeout(timer);
  }, [run, words.length]);

  const replay = () => {
    setShown(0);
    setRun((value) => value + 1);
  };

  return (
    <div className="transcript" data-listening={listening}>
      <p className="transcript-head">
        <span className="transcript-bars" aria-hidden>
          <i />
          <i />
          <i />
          <i />
          <i />
        </span>
        <span>{listening ? "Transcription en cours" : "Transcription"}</span>
        <button type="button" onClick={replay} aria-label="Rejouer la transcription">
          <HugeiconsIcon icon={RepeatIcon} size={18} strokeWidth={1.6} />
        </button>
      </p>
      {/* Les lecteurs d'écran lisent la phrase entière, sans l'animation. */}
      <p className="sr-only">{text}</p>
      <p className="transcript-text" aria-hidden>
        {words.map((word, index) => (
          <span
            key={index}
            data-state={
              index >= shown ? "hidden" : index === shown - 1 && listening ? "new" : "set"
            }
          >
            {word}{" "}
          </span>
        ))}
      </p>
    </div>
  );
}
