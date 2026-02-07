"use client";

import { useState, useEffect } from "react";

const TIPS = [
  "Do not use Honesty to hurt other people! Do not use honesty as an excuse to be verbally sadistic.",
  "Stealing generates poverty karma.",
  "Mastery of the virtues is the mastery of balance. In life everything must be balanced.",
  "The soul developes by giving, not by accumulating!",
  "When a person goes through a lot of suffering he developes Compassion.",
  "Life is like an echo. What you send out comes back to you many, many times! Practice Loving-Kindness.",
  "When you react strongly, reaction from other people will be strong. When you react with Loving-Kindness, it will cool them down.",
  "When you give and share, you become a channel for Abundance. Giving money away is a science",
  "If you want to pay off your negative karma fast, Do service and tithing.",
];

export function UrjaTips() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % TIPS.length);
    }, 6000);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="bg-white/70 rounded-lg p-6 shadow-soft border border-calm-lavender">
      <p className="text-urja-800 text-lg leading-relaxed italic">&ldquo;{TIPS[index]}&rdquo;</p>
    </div>
  );
}
