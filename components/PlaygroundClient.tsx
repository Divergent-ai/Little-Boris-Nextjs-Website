"use client";

import { useMemo, useState } from "react";
import { SparkIcon } from "@/components/Icons";

const challenges = [
  "Deliver a weather forecast using only biscuit metaphors.",
  "Explain your last meal as though it was a national emergency.",
  "Give a 20-second motivational speech to a lonely kettle.",
  "Read the next comment in your grandest statesman voice.",
  "Invent a law that makes Mondays mildly less offensive.",
  "Attempt a dramatic hair reset without using your hands.",
  "Describe a supermarket queue like a wildlife documentary.",
  "Perform a victory speech for successfully making a cup of tea.",
];

const verdicts = [
  "Respectably chaotic",
  "Cabinet-level nonsense",
  "Tea-powered excellence",
  "Hair: completely ungovernable",
  "Public inquiry required",
];

function pickDifferent(items: string[], current: string): string {
  const alternatives = items.filter((item) => item !== current);
  return alternatives[Math.floor(Math.random() * alternatives.length)] ?? items[0];
}

export function PlaygroundClient() {
  const [challenge, setChallenge] = useState(challenges[0]);
  const [energy, setEnergy] = useState(62);
  const [claps, setClaps] = useState(0);
  const verdict = useMemo(() => verdicts[Math.min(verdicts.length - 1, Math.floor(energy / 21))], [energy]);

  return (
    <div className="playground-grid">
      <section className="interactive-card interactive-card--challenge">
        <div className="interactive-card__header">
          <span className="pill pill--light"><SparkIcon /> Instant challenge</span>
          <span className="interactive-card__number">01</span>
        </div>
        <p className="challenge-copy" aria-live="polite">“{challenge}”</p>
        <button className="button button--cream" type="button" onClick={() => setChallenge((current) => pickDifferent(challenges, current))}>
          Give me another
        </button>
      </section>

      <section className="interactive-card interactive-card--meter">
        <div className="interactive-card__header">
          <span className="pill">Boris-o-meter</span>
          <span className="interactive-card__number">02</span>
        </div>
        <div className="meter-figure" aria-hidden="true">
          <span className="meter-figure__hair" style={{ transform: `scale(${0.72 + energy / 180}) rotate(${(energy - 50) / 18}deg)` }} />
          <span className="meter-figure__face">{energy > 78 ? "😮" : energy > 45 ? "😏" : "🙂"}</span>
        </div>
        <label className="range-label" htmlFor="boris-energy">
          Stream energy <strong>{energy}%</strong>
        </label>
        <input id="boris-energy" className="range-input" type="range" min="0" max="100" value={energy} onChange={(event) => setEnergy(Number(event.target.value))} />
        <p className="meter-verdict" aria-live="polite">Verdict: {verdict}</p>
      </section>

      <section className="interactive-card interactive-card--clap">
        <div className="interactive-card__header">
          <span className="pill pill--dark">Applause desk</span>
          <span className="interactive-card__number">03</span>
        </div>
        <button className="clap-button" type="button" onClick={() => setClaps((value) => value + 1)} aria-label="Add applause">
          <span className="clap-button__emoji" aria-hidden="true">👏</span>
          <span>Deploy applause</span>
        </button>
        <div className="clap-count" aria-live="polite">
          <strong>{claps.toLocaleString("en-GB")}</strong>
          <span>official claps</span>
        </div>
        <button className="text-button" type="button" onClick={() => setClaps(0)} disabled={claps === 0}>Reset the chamber</button>
      </section>
    </div>
  );
}
