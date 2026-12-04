import { useEffect, useState } from "react";
import { prefersReducedMotion } from "./motion";

// Letters shuffle, then settle into the final text (used on the hero name).
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>/{}=+*#";
export function useScramble(target: string, start = true, speed = 38) {
  const [text, setText] = useState(start ? "" : target);
  useEffect(() => {
    if (!start) return;
    if (prefersReducedMotion()) {
      setText(target);
      return;
    }
    let frame = 0;
    const total = target.length * 3 + 6;
    const id = window.setInterval(() => {
      frame++;
      const revealed = Math.floor((frame / total) * target.length);
      setText(
        target
          .split("")
          .map((ch, i) => (i < revealed || ch === " " || ch === "." ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
          .join("")
      );
      if (frame >= total) {
        setText(target);
        window.clearInterval(id);
      }
    }, speed);
    return () => window.clearInterval(id);
  }, [target, start, speed]);
  return text;
}
