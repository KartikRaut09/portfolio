"use client";

import React from "react";

const MOTES = [
  { left: "6%", top: "18%", size: 4, dur: "11s", delay: "0s", color: "bg-cyan-pixel" },
  { left: "14%", top: "62%", size: 5, dur: "13s", delay: "1.2s", color: "bg-accent" },
  { left: "24%", top: "32%", size: 4, dur: "9.5s", delay: "0.4s", color: "bg-emerald-pixel" },
  { left: "35%", top: "76%", size: 5, dur: "12s", delay: "2.1s", color: "bg-cyan-pixel" },
  { left: "48%", top: "24%", size: 4, dur: "10.5s", delay: "0.9s", color: "bg-accent" },
  { left: "58%", top: "68%", size: 6, dur: "14s", delay: "1.7s", color: "bg-coral-pixel" },
  { left: "69%", top: "40%", size: 4, dur: "11.5s", delay: "0.2s", color: "bg-cyan-pixel" },
  { left: "78%", top: "20%", size: 5, dur: "12.5s", delay: "2.5s", color: "bg-accent" },
  { left: "86%", top: "60%", size: 4, dur: "10s", delay: "1.1s", color: "bg-emerald-pixel" },
  { left: "93%", top: "30%", size: 5, dur: "13.5s", delay: "0.6s", color: "bg-accent" },
];

export function AmbientSky() {
  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Floating retro pixel fireflies / golden embers */}
      {MOTES.map((m, i) => (
        <span
          key={i}
          className={`absolute ${m.color} opacity-35 animate-mote-drift`}
          style={{
            left: m.left,
            top: m.top,
            width: `${m.size}px`,
            height: `${m.size}px`,
            animationDuration: m.dur,
            animationDelay: m.delay,
            boxShadow: "0 0 8px currentColor",
          }}
        />
      ))}

      {/* Subtle drifting shooting star streaks (visible mostly in night mode) */}
      <span className="theme-only-night shooting-star shooting-star-1" />
      <span className="theme-only-night shooting-star shooting-star-2" />
    </div>
  );
}
