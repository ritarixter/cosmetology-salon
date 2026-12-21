import { useLang } from "~/hooks/useLang";
import { Logo } from "~/components/Logo/Logo";
import { Button } from "~/components/Button/Button";
import { Container } from "~/components/Container/Container";
import { useReveal } from "~/components/Reveal/Reveal";
import styles from "./Footer.module.scss";

interface FooterProps {
  /**
   * glass — полупрозрачный футер со стеклом (как в макете), для наложения
   *         на фото блока «Обучение»;
   * solid — тёмная подложка, когда под футером нет фото.
   */
  variant?: "glass" | "solid";
}

/**
 * Футер «Контакты и запись».
 * Комментарий дизайнера: при скролле футер плавно наплывает снизу на фото
 * блока «Обучение», полупрозрачный, с эффектом стекла — фото под ним видно
 * и слегка размыто, текст и кнопка остаются чёткими.
 *
 * Вариант glass поднимается отрицательным верхним отступом на нижнюю часть
 * фото блока «Обучение»; backdrop-filter обрабатывает только фон под футером.
 */
export function Footer({ variant = "solid" }: FooterProps) {
  const { content, buildHref } = useLang();
  const footer = content.components.footer;
  const { ref, isVisible } = useReveal<HTMLElement>({
    threshold: 0.2,
    rootMargin: "0px",
  });

  return (
    <footer
      id="contacts"
      ref={ref}
      className={[
        styles.footer,
        styles[variant],
        isVisible ? styles.visible : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <Container className={styles.inner}>
        <div className={styles.top}>
          <section className={styles.booking} aria-labelledby="footer-title">
            <h2 id="footer-title" className={styles.title}>
              <span className="accent">{footer.titleAccent}</span>
              {footer.titleRest}
            </h2>
            <p className={`text-lg ${styles.text}`}>{footer.text}</p>
            <Button
              href={footer.ctaHref}
              variant="softGlass"
              size="lg"
              className={styles.cta}
            >
              {footer.cta}
            </Button>
          </section>

          <section className={styles.contacts} aria-labelledby="footer-contacts">
            <h3 id="footer-contacts" className={`h4 ${styles.contactsTitle}`}>
              {footer.contactsTitle}
            </h3>
            <ul className={styles.contactsList}>
              {footer.contacts.map(({ label, href }) => (
                <li key={label}>
                  <a
                    className={styles.link}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
            <a className={styles.link} href={footer.phoneHref}>
              {footer.phone}
            </a>
          </section>
        </div>

        <div className={styles.bottom}>
          <Logo tone="light" to={buildHref("/")} />
          <nav aria-label={footer.ariaNavigation}>
            <ul className={styles.nav}>
              {footer.navLinks.map(({ label, href }) => (
                <li key={href}>
                  <a className={styles.navLink} href={href}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </Container>
    </footer>
  );
}
