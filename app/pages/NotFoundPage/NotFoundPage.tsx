import { Reveal } from "~/components/Reveal/Reveal";
import { useLang } from "~/hooks/useLang";
import styles from "./NotFoundPage.module.scss";
import { useNavigate } from "react-router";
import { Button } from "~/components/Button/Button";

export const NotFoundPage = () => {
  const { buildHref } = useLang();
  const navigate = useNavigate();
  return (
    <main className={styles.page}>
      <div className={styles.glow} aria-hidden="true" />

      <section className={styles.inner} aria-labelledby="not-found-title">
        <Reveal as="div" className={styles.codeWrap}>
          <span className={styles.code}>404</span>
          <span className={styles.codeLine} aria-hidden="true" />
        </Reveal>

        <Reveal as="div" delay={100} className={styles.content}>
          <p className={styles.eyebrow}>Page not found</p>
          <h1 id="not-found-title" className={styles.heading}>
            This page does not exist.
          </h1>
          <p className={styles.subtitle}>
            The link may be outdated or mistyped. Use the button below to get
            back to the home page.
          </p>

          <div className={styles.actions}>
            <Button onClick={() => navigate(buildHref("/"))}>
              Back to home
            </Button>
          </div>
        </Reveal>
      </section>
    </main>
  );
};
