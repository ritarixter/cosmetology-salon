import { Button } from "~/components/Button/Button";
import { Container } from "~/components/Container/Container";
import { useLang } from "~/hooks/useLang";
import trainingPhoto from "~/assets/images/training/training-photo.png";
import styles from "./TrainingSection.module.scss";

/** Training callout over the full-bleed studio photo. */
export function TrainingSection() {
  const { content } = useLang();
  const training = content.pages.home.training;

  return (
    <section
      id="training"
      className={styles.section}
      aria-labelledby="training-title"
    >
      <img
        className={styles.photo}
        src={trainingPhoto}
        alt=""
        loading="lazy"
        decoding="async"
      />
      <span className={styles.shade} aria-hidden="true" />
      <Container className={styles.inner}>
        <div className={styles.copy}>
          <h2 id="training-title" className={styles.title}>
            <span className="accent">{training.titleAccent}</span>
            {training.titleRest}
          </h2>
          <p className={styles.description}>{training.description}</p>
          <Button
            href={training.ctaHref}
            variant="textLight"
            size="md"
            className={styles.cta}
          >
            {training.cta}
          </Button>
        </div>
      </Container>
    </section>
  );
}
