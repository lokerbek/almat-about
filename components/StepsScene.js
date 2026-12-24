"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./StepsScene.module.css";

// Закреплённая сцена: блок «прилипает» к экрану, а шаги сменяются по мере прокрутки.
// До загрузки JS и при prefers-reduced-motion это обычный список со всеми шагами.
// Шаг: { step, text } или { step, title, text }.
export default function StepsScene({ steps }) {
  const trackRef = useRef(null);
  const barRef = useRef(null);
  const [active, setActive] = useState(null);
  const count = steps.length;

  useEffect(() => {
    const track = trackRef.current;
    if (!track || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = track.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
      setActive(Math.min(count - 1, Math.floor(progress * count)));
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
  }, [count]);

  const pinned = active !== null;
  const stateOf = (i) => (!pinned ? "" : i < active ? styles.past : i === active ? styles.current : styles.future);

  return (
    <div className={styles.scene} data-mode={pinned ? "pinned" : "list"}>
      <div ref={trackRef} className={styles.track} style={{ "--steps": count }}>
        <div className={styles.pin}>
          <div className={`container ${styles.layout}`}>
            {pinned && (
              <p className={styles.counter} aria-hidden="true">
                <span key={active} className={styles.number}>
                  {steps[active].step}
                </span>
                <span className={styles.total}>/{steps.at(-1).step}</span>
              </p>
            )}
            <ol className={styles.steps}>
              {steps.map((item, i) => (
                <li key={item.step} className={`${styles.step} ${stateOf(i)}`} aria-current={i === active ? "step" : undefined}>
                  <span className={styles.stepNo}>{item.step}</span>
                  <div>
                    {item.title && <h3 className={styles.title}>{item.title}</h3>}
                    <p className={item.title ? styles.detail : undefined}>{item.text}</p>
                  </div>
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
    </div>
  );
}
