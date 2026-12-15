import { Link } from "react-router";
import lotusDark from "~/assets/images/lotus_dark.svg";
import lotusLight from "~/assets/images/lotus_light.svg";
import styles from "./Logo.module.scss";

interface LogoProps {
  /** dark — тёмный логотип на светлом фоне, light — светлый на тёмном */
  tone?: "dark" | "light";
  to?: string;
  ariaLabel?: string;
  className?: string;
  onClick?: () => void;
}

export function Logo({
  tone = "dark",
  to = "/",
  ariaLabel = "Cos Beauty",
  className,
  onClick,
}: LogoProps) {
  return (
    <Link
      to={to}
      aria-label={ariaLabel}
      onClick={onClick}
      className={[styles.logo, styles[tone], className].filter(Boolean).join(" ")}
    >
      <span className={styles.mark} aria-hidden="true">
        <img src={tone === "light" ? lotusLight : lotusDark} alt="" />
      </span>
      <span className={styles.text}>
        <span className="accent">Cos</span> Beauty
      </span>
    </Link>
  );
}
