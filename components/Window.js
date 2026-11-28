import styles from "./Window.module.css";

// Карточка-«окно» в духе Y2K: цветная шапка с тремя точками, заголовком и необязательной меткой.
export default function Window({ title, label, accent = "pink", as: Tag = "div", className = "", children }) {
  return (
    <Tag className={`${styles.window} ${className}`}>
      <div className={`${styles.bar} ${styles[accent]}`}>
        <span className={styles.dots} aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        {title && <span className={styles.title}>{title}</span>}
        {label && <span className={styles.label}>{label}</span>}
      </div>
      <div className={styles.body}>{children}</div>
    </Tag>
  );
}
