"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./WordReveal.module.css";

// Крупный текст, слова которого загораются по очереди, пока блок проходит через экран.
// На сервере и без JS все слова сразу яркие, поэтому текст читается в любом случае.
export default function WordReveal({ paragraphs, className = "" }) {
  const ref = useRef(null);
  const words = paragraphs.map((paragraph) => paragraph.split(" "));
  const starts = wordStarts(words);
  const total = words.reduce((sum, list) => sum + list.length, 0);
  const [lit, setLit] = useState(total);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Подсветка начинается, когда верх блока на 85% высоты экрана, и заканчивается, когда низ на 60%
      const start = vh * 0.85;
      const end = vh * 0.6;
      const progress = (start - rect.top) / (rect.height + start - end);
      setLit(Math.round(Math.min(1, Math.max(0, progress)) * total));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [total]);

  return (
    <div ref={ref} className={`${styles.text} ${className}`}>
      {words.map((list, p) => (
        <p key={p}>
          {list.map((word, w) => (
            <span key={w} className={starts[p] + w < lit ? styles.on : styles.off}>
              {word}{" "}
            </span>
          ))}
        </p>
      ))}
    </div>
  );
}

// Порядковый номер первого слова каждого абзаца.
function wordStarts(words) {
  let sum = 0;
  return words.map((list) => {
    const start = sum;
    sum += list.length;
    return start;
  });
}
