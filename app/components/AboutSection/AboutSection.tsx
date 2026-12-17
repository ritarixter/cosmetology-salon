import { useEffect, useState } from "react";
import { Container } from "~/components/Container/Container";
import { apparatusTreatments } from "~/components/Procedures/procedureData";
import { useLang } from "~/hooks/useLang";
import styles from "./AboutSection.module.scss";

const firstProcedure = apparatusTreatments.find(
  (treatment) => treatment.id === "microwave-therapy",
);
const procedureSlides = firstProcedure
  ? [
      firstProcedure,
      ...apparatusTreatments.filter(
        (treatment) => treatment.id !== firstProcedure.id,
      ),
    ]
  : apparatusTreatments;

/** Studio introduction and the four reasons to choose the studio. */
export function AboutSection() {
  const { content } = useLang();
  const about = content.pages.home.about;
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % procedureSlides.length);
    }, 3000);

    return () => window.clearInterval(timer);
  }, []);

  const currentSlide = procedureSlides[activeSlide];
  const currentTitle =
    about.procedureNames[currentSlide.id as keyof typeof about.procedureNames];

  return (
    <section id="about" className={styles.section} aria-labelledby="about-title">
      <Container className={styles.layout}>
        <div className={styles.copy}>
          <h2 id="about-title" className={`h2 ${styles.title}`}>
            <span className="accent">{about.title}</span>
          </h2>
          <div className={styles.description}>
            {about.description.map((paragraph) => (
              <p className="text-lg" key={paragraph}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <figure className={styles.photo}>
          <img
            key={currentSlide.id}
            className={styles.image}
            src={currentSlide.image}
            alt={currentTitle}
            loading={activeSlide === 0 ? "eager" : "lazy"}
            decoding="async"
          />
          <span className={styles.texture} aria-hidden="true" />
          <figcaption className={styles.caption}>
            <span>{about.imageCaptionLabel}</span>
            <span>{currentTitle}</span>
          </figcaption>
        </figure>

        <div className={styles.reasons} aria-labelledby="about-reasons-title">
          <h3 id="about-reasons-title" className={`h4 ${styles.reasonsTitle}`}>
            {about.reasonsTitle}
          </h3>
          <ul className={styles.reasonList}>
            {about.reasons.map((reason) => (
              <li className={styles.reason} key={reason.title}>
                <h4 className={styles.reasonTitle}>{reason.title}</h4>
                <p className={`text-lg ${styles.reasonText}`}>{reason.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
