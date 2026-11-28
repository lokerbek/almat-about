"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Process.module.css";

// Закреплённая сцена: секция «прилипает» к экрану, а шаги сменяются по мере прокрутки.
// До загрузки JS и при prefers-reduced-motion это обычный список со всеми шагами.
export default function Process({ process, t }) {
  const trackRef = useRef(null);
  const barRef = useRef(null);
  const [active, setActive] = useState(null);
  const steps = process.length;

  useEffect(() => {
    const track = trackRef.current;
    if (!track || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = track.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
      setActive(Math.min(steps - 1, Math.floor(progress * steps)));
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`;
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
  }, [steps]);

  const pinned = active !== null;
  const stateOf = (i) => (!pinned ? "" : i < active ? styles.past : i === active ? styles.current : styles.future);

  return (
    <section
      id="process"
      className={`section ${styles.section}`}
      data-mode={pinned ? "pinned" : "list"}
      aria-labelledby="process-title"
    >
      <div className="container">
        <h2 id="process-title" className="headline">
          {t.sections.process}
        </h2>
      </div>

      <div ref={trackRef} className={styles.track} style={{ "--steps": steps }}>
        <div className={styles.pin}>
          <div className={`container ${styles.layout}`}>
            {pinned && (
              <p className={styles.counter} aria-hidden="true">
                <span key={active} className={styles.number}>
                  {process[active].step}
                </span>
                <span className={styles.total}>/{process.at(-1).step}</span>
              </p>
            )}
            <ol className={styles.steps}>
              {process.map((item, i) => (
                <li key={item.step} className={`${styles.step} ${stateOf(i)}`} aria-current={i === active ? "step" : undefined}>
                  <span className={styles.stepNo}>{item.step}</span>
                  <p>{item.text}</p>
                </li>
              ))}
            </ol>
          </div>
          {pinned && (
            <div className={`container ${styles.progress}`} aria-hidden="true">
              <span ref={barRef} className={styles.bar} />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
