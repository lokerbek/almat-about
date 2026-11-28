"use client";

import { useEffect, useState } from "react";
import styles from "./Terminal.module.css";

const CHAR_DELAY = 35;
const LINE_PAUSE = 450;
const START_DELAY = 600;

// Карточка-терминал: строки печатаются по символу, курсор стоит на текущей строке.
export default function Terminal({ lines }) {
  const chars = lines.map((line) => Array.from(line));
  const offsets = startOffsets(chars);
  const total = offsets.at(-1) + chars.at(-1).length;

  const [count, setCount] = useState(0);

  useEffect(() => {
    const chars = lines.map((line) => Array.from(line));
    const lineEnds = new Set(startOffsets(chars).map((start, i) => start + chars[i].length));
    const total = Math.max(...lineEnds);
    let timer;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      timer = setTimeout(() => setCount(total), 0);
      return () => clearTimeout(timer);
    }

    let typed = 0;
    const tick = () => {
      typed += 1;
      setCount(typed);
      if (typed < total) timer = setTimeout(tick, lineEnds.has(typed) ? LINE_PAUSE : CHAR_DELAY);
    };
    timer = setTimeout(tick, START_DELAY);
    return () => clearTimeout(timer);
  }, [lines]);

  const current = chars.findIndex((line, i) => count < offsets[i] + line.length);
  const cursorLine = current === -1 ? chars.length - 1 : current;

  return (
    <div className={styles.terminal}>
      <div className={styles.bar} aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <p className="sr-only">{lines.join(" ")}</p>
      <div className={styles.body} aria-hidden="true">
        {chars.map((line, i) => {
          const shown = line.slice(0, Math.max(0, count - offsets[i])).join("");
          const tone = line[0] === "✓" ? styles.success : line[0] === ">" ? styles.command : "";
          return (
            <div key={i} className={`${styles.line} ${tone}`}>
              <span className={styles.ghost}>{lines[i]}</span>
              <span className={styles.typed}>
                {tone === styles.command ? (
                  <>
                    <span className={styles.prompt}>{shown.slice(0, 1)}</span>
                    {shown.slice(1)}
                  </>
                ) : (
                  shown
                )}
                {i === cursorLine && <span className={styles.cursor} />}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// С какого по счёту символа начинается каждая строка.
function startOffsets(chars) {
  let sum = 0;
  return chars.map((line) => {
    const start = sum;
    sum += line.length;
    return start;
  });
}
