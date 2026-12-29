"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { useWorld } from "@/components/providers/WorldProvider";

export function ScrollToTop() {
  const { playSfx } = useWorld();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={() => {
        playSfx("warp");
        window.scrollTo({ top: 0, behavior: "smooth" });
      }}
      onMouseEnter={() => playSfx("hover")}
      aria-label="Scroll back to top"
      title="Back to top"
      className={`pixel-btn fixed bottom-20 md:bottom-6 right-4 md:right-6 z-40 bg-accent text-accent-ink p-3 cursor-pointer transition-all duration-300 ${
        show
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 translate-y-6 pointer-events-none"
      }`}
    >
      <ArrowUp className="w-4 h-4 animate-bounce-soft" />
    </button>
  );
}
