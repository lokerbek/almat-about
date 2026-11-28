"use client";

import { useEffect, useState } from "react";
import styles from "./Terminal.module.css";

const CHAR_DELAY = 35;
const LINE_PAUSE = 450;
const START_DELAY = 600;

// Карточка-терминал: строки печатаются по символу, курсор стоит на текущей строке.
export default function Terminal({ lines }) {
  const chars = lines.map((line) => Array.from(line));
  const offsets = chars.reduce((acc, line, i) => [...acc, (acc[i - 1] ?? 0) + (i ? chars[i - 1].length : 0)], []);
  const total = offsets.at(-1) + chars.at(-1).length;
  const lineEnds = new Set(chars.map((line, i) => offsets[i] + line.length));

  const [count, setCount] = useState(0);

  useEffect(() => {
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
    // Строки статичны, перезапускать печать при ререндере не нужно.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [total]);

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
                {shown}
                {i === cursorLine && <span className={styles.cursor} />}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
