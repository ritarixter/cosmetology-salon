import { useCallback, useEffect, useState, type CSSProperties } from "react";
import { useLang } from "~/hooks/useLang";
import { Logo } from "~/components/Logo/Logo";
import { Button } from "~/components/Button/Button";
import styles from "./Header.module.scss";

const SCROLL_THRESHOLD = 40;

/** Задержка каскадного появления пунктов мобильного меню */
const stagger = (step: number) =>
  ({ "--menu-delay": `${80 + step * 60}ms` }) as CSSProperties;

/**
 * Блокирует прокрутку страницы. Ширину пропавшего скроллбара возвращаем
 * отступом справа (body и фиксированный хэдер читают --scrollbar-comp),
 * иначе контент и кнопка закрытия меню сдвигаются вправо.
 */
function lockScroll() {
  const root = document.documentElement;
  const scrollbarWidth = window.innerWidth - root.clientWidth;
  root.style.setProperty("--scrollbar-comp", `${scrollbarWidth}px`);
  document.body.style.paddingRight = `${scrollbarWidth}px`;
  document.body.style.overflow = "hidden";
}

function unlockScroll() {
  document.documentElement.style.removeProperty("--scrollbar-comp");
  document.body.style.paddingRight = "";
  document.body.style.overflow = "";
}

/**
 * Фиксированный хэдер с эффектом стекла.
 * Комментарий дизайнера: «хэдер зафиксирован, эффект glass и при скролле всё,
 * что попадает под него, может искажаться».
 * Преломление фона делает SVG displacement filter на backdrop-filter;
 * если браузер его не поддерживает, остаётся стандартное стеклянное размытие.
 */
export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isCompact, setIsCompact] = useState(false);
  const { content, buildHref } = useLang();
  const header = content.components.header;
  const footer = content.components.footer;

  const closeMenu = useCallback(() => setIsMenuOpen(false), []);
  const toggleMenu = useCallback(() => setIsMenuOpen((prev) => !prev), []);

  // Состояние «прокручено»: над первым экраном хэдер прозрачнее, ниже — плотнее
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > SCROLL_THRESHOLD);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // На планшете и телефоне под хэдером тёмная часть фото —
  // хэдер сразу в «тёмном» состоянии со светлым логотипом
  useEffect(() => {
    const compact = window.matchMedia("(max-width: 840px)");
    const update = () => setIsCompact(compact.matches);
    update();
    compact.addEventListener("change", update);
    return () => compact.removeEventListener("change", update);
  }, []);

  // Блокируем прокрутку страницы при открытом меню
  useEffect(() => {
    if (!isMenuOpen) return;
    lockScroll();
    return unlockScroll;
  }, [isMenuOpen]);

  // Закрытие меню по Escape и при переходе на десктопную ширину
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };
    const desktop = window.matchMedia("(min-width: 1201px)");
    const onDesktop = (e: MediaQueryListEvent) => e.matches && closeMenu();
    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onDesktop);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [closeMenu]);

  const isDark = isScrolled || isCompact;
  const stateClass = isMenuOpen
    ? styles.open
    : isDark
      ? styles.scrolled
      : styles.top;

  return (
    <header className={`${styles.header} ${stateClass}`}>
      <svg className={styles.filterDefs} aria-hidden="true" focusable="false">
        <defs>
          <filter
            id="liquid-glass-distortion"
            x="-15%"
            y="-30%"
            width="130%"
            height="160%"
            colorInterpolationFilters="sRGB"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.018 0.045"
              numOctaves="2"
              seed="8"
              result="glassNoise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="glassNoise"
              scale="16"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      <div className={styles.inner}>
        <Logo
          tone={isDark && !isMenuOpen ? "light" : "dark"}
          to={buildHref("/")}
          ariaLabel={header.ariaHome}
          onClick={closeMenu}
          className={styles.logo}
        />

        <nav
          id="main-navigation"
          className={`${styles.navigation} ${isMenuOpen ? styles.navigationOpen : ""}`}
          aria-label={header.ariaMainNavigation}
        >
          <ul className={styles.navList}>
            {header.navLinks.map(({ label, href }, i) => (
              <li key={`${href}-${label}`} className={styles.navLi} style={stagger(i)}>
                <a className={styles.navItem} href={href} onClick={closeMenu}>
                  <span className={styles.navIndex} aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className={styles.navLabel}>{label}</span>
                </a>
              </li>
            ))}
          </ul>

          {/* Нижняя часть мобильного меню: запись и контакты */}
          <div
            className={styles.menuFooter}
            style={stagger(header.navLinks.length)}
          >
            <Button
              href={header.ctaHref}
              variant="primary"
              size="lg"
              fullWidth
              onClick={closeMenu}
            >
              {header.cta}
            </Button>

            <div className={styles.menuContacts}>
              {footer.contacts.map(({ label, href }) => (
                <a
                  key={href}
                  className={styles.menuContact}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {label}
                </a>
              ))}
              <a className={styles.menuContact} href={footer.phoneHref}>
                {footer.phone}
              </a>
            </div>
          </div>
        </nav>

        <Button
          href={header.ctaHref}
          variant="outlineLight"
          size="lg"
          className={styles.cta}
          tabIndex={isMenuOpen ? -1 : undefined}
        >
          {header.cta}
        </Button>

        <button
          className={`${styles.burger} ${isMenuOpen ? styles.burgerOpen : ""}`}
          onClick={toggleMenu}
          aria-expanded={isMenuOpen}
          aria-controls="main-navigation"
          aria-label={isMenuOpen ? header.ariaMenuClose : header.ariaMenuOpen}
          type="button"
        >
          <span className={styles.burgerLine} />
          <span className={styles.burgerLine} />
          <span className={styles.burgerLine} />
        </button>
      </div>
    </header>
  );
}
