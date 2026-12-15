import { type ReactNode } from "react";
import { Link } from "react-router";
import styles from "./AuthLayout.module.scss";

interface SecureBlockProps {
  title: string;
  description: string;
}

interface AuthLayoutProps {
  /** Eyebrow label above the main heading (e.g. "Account access") */
  eyebrow: string;
  /** Main H1 — use <span> inside for the coloured accent word */
  heading: ReactNode;
  /** Subtitle below the heading */
  subtitle: string;
  /** Bottom-left secure/info block */
  secureBlock: SecureBlockProps;
  /** Form panel heading (H2) */
  formHeading: string;
  /** Form panel subtitle */
  formSubtitle: string;
  /** Form content (inputs, checkbox, button…) */
  children: ReactNode;
  /** Bottom row: "New to Cosmetology Salon?" */
  footerText: string;
  /** Bottom row link label ("Create an account →") */
  footerLinkLabel: string;
  /** Bottom row link href ("/register") */
  footerLinkTo: string;
  /** aria-label for the info section */
  infoAriaLabel?: string;
  /** aria-label for the form section */
  formAriaLabel?: string;
}

export function AuthLayout({
  eyebrow,
  heading,
  subtitle,
  secureBlock,
  formHeading,
  formSubtitle,
  children,
  footerText,
  footerLinkLabel,
  footerLinkTo,
  infoAriaLabel,
  formAriaLabel,
}: AuthLayoutProps) {
  return (
    <main className={styles.page}>
      <div className={styles.inner}>
        {/* ─── Left section ───────────────────────────────────── */}
        <section className={styles.info} aria-label={infoAriaLabel}>
          <div className={styles.eyebrow}>
            <span className={styles.eyebrowLine} aria-hidden="true" />
            <span className={styles.eyebrowText}>{eyebrow}</span>
          </div>

          <h1 className={styles.heading}>{heading}</h1>

          <p className={styles.subtitle}>{subtitle}</p>

          <div className={styles.secureBlock}>
            <div className={styles.secureTop}>
              <h4 className={styles.secureTitle}>{secureBlock.title}</h4>
              <p className={styles.secureDescription}>
                {secureBlock.description}
              </p>
            </div>
          </div>
        </section>

        {/* ─── Right section — form ────────────────────────────── */}
        <section className={styles.formSection} aria-label={formAriaLabel}>
          <h2 className={styles.formHeading}>{formHeading}</h2>
          <p className={styles.formSubtitle}>{formSubtitle}</p>

          {children}

          <div className={styles.footer}>
            <span className={styles.footerText}>{footerText}</span>
            <Link to={footerLinkTo} className={styles.footerLink}>
              {footerLinkLabel}
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
