import { useLang } from "~/hooks/useLang";
import styles from "./TreatmentMarquee.module.scss";

/** Бегущая строка с основными процедурами студии. */
export function TreatmentMarquee() {
  const { content } = useLang();
  const { marqueeItems, marqueeLabel } = content.pages.home;

  return (
    <section className={styles.marquee} aria-label={marqueeLabel}>
      <div className={styles.viewport}>
        <div className={styles.track}>
          {[false, true].map((isDuplicate) => (
            <ul
              key={isDuplicate ? "duplicate" : "original"}
              className={styles.group}
              aria-hidden={isDuplicate || undefined}
            >
              {marqueeItems.map((item) => (
                <li className={styles.item} key={item}>
                  {item}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
