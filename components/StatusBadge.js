import styles from "./StatusBadge.module.css";

// Метка статуса проекта: «готово» зелёная, всё остальное («в работе») оранжевая.
export default function StatusBadge({ status, t }) {
  return <span className={`${styles.badge} ${status === t.statusDone ? styles.done : styles.progress}`}>{status}</span>;
}
