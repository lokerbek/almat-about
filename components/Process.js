import Link from "next/link";
import StepsScene from "./StepsScene";
import styles from "./Process.module.css";

export default function Process({ process, t }) {
  return (
    <section id="process" className={`section ${styles.section}`} aria-labelledby="process-title">
      <div className="container">
        <h2 id="process-title" className="headline">
          {t.sections.process}
        </h2>
      </div>
      <StepsScene steps={process} />
      <div className={`container ${styles.more}`}>
        <Link className="btn btn-ghost" href={`${t.prefix}/how-i-built`}>
          {t.howIBuiltMore}
        </Link>
      </div>
    </section>
  );
}
