import { useLang } from "~/hooks/useLang";
import { Button } from "~/components/Button/Button";
import { Container } from "~/components/Container/Container";
import introBg from "~/assets/images/intro_bg.png";
import styles from "./Intro.module.scss";

// Каскадное появление при загрузке: шаг 120ms
const delay = (step: number) =>
  ({ ["--appear-delay" as string]: `${200 + step * 120}ms` }) as React.CSSProperties;

/** Первый экран: заголовок, подзаголовок и переход к процедурам. */
export function Intro() {
  const { content } = useLang();
  const intro = content.pages.home.intro;

  return (
    <section className={styles.intro} aria-labelledby="intro-title">
      <div className={styles.media} aria-hidden="true">
        <img
          className={styles.image}
          src={introBg}
          alt=""
          fetchPriority="high"
          decoding="async"
        />
      </div>

      <Container className={styles.inner}>
        <div className={styles.content}>
          <h1 id="intro-title" className={styles.title}>
            {intro.titleLines.map((line, index) => (
              <span key={line} className={styles.line} style={delay(index)}>
                {line}
              </span>
            ))}
            <span
              className={`${styles.line} accent`}
              style={delay(intro.titleLines.length)}
            >
              {intro.titleAccent}
            </span>
          </h1>

          <p
            className={`lead ${styles.subtitle} ${styles.appear}`}
            style={delay(4)}
          >
            {intro.subtitle}
          </p>
        </div>

        <div className={`${styles.actions} ${styles.appear}`} style={delay(5)}>
          <Button href={intro.ctaHref} variant="primary" size="lg">
            {intro.cta}
          </Button>
        </div>
      </Container>
    </section>
  );
}
