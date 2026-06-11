"use client";

import { useEffect, useMemo, useState } from "react";

const options = [
  "Tea review series",
  "Little Boris interviews Big Boris",
  "Hair tutorial (inadvisable)",
] as const;

const startingVotes = [43, 35, 22];
const storageKey = "little-boris-member-vote";

export function MemberPoll() {
  const [selected, setSelected] = useState<number | null>(null);

  useEffect(() => {
    const stored = window.localStorage.getItem(storageKey);
    if (stored !== null) {
      const parsed = Number(stored);
      if (Number.isInteger(parsed) && parsed >= 0 && parsed < options.length) {
        const timer = window.setTimeout(() => setSelected(parsed), 0);
        return () => window.clearTimeout(timer);
      }
    }
  }, []);

  const percentages = useMemo(() => {
    if (selected === null) return startingVotes;
    const totals = startingVotes.map((value, index) => value + (index === selected ? 1 : 0));
    const sum = totals.reduce((total, value) => total + value, 0);
    return totals.map((value) => Math.round((value / sum) * 100));
  }, [selected]);

  function vote(index: number) {
    setSelected(index);
    window.localStorage.setItem(storageKey, String(index));
  }

  return (
    <div className="poll-options" aria-label="Vote on what Little Boris should do next">
      {options.map((option, index) => (
        <button
          key={option}
          type="button"
          className={selected === index ? "poll-option poll-option--selected" : "poll-option"}
          onClick={() => vote(index)}
          aria-pressed={selected === index}
        >
          <span>{option}</span>
          <strong>{percentages[index]}%</strong>
        </button>
      ))}
      <p className="poll-status" aria-live="polite">
        {selected === null
          ? "Choose one option. Your vote is remembered on this device."
          : `Vote recorded for “${options[selected]}”. You can change it any time.`}
      </p>
    </div>
  );
}
