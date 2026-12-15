import type { AnchorHTMLAttributes, ReactNode } from "react";
import styles from "./TextLink.module.scss";

interface TextLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** dark — тёмный текст, light — светлый текст на тёмном фоне */
  tone?: "dark" | "light";
  children: ReactNode;
}

/** Подчёркнутая текстовая ссылка из дизайн-системы («Спросить о курсах ↓»). */
export function TextLink({
  tone = "dark",
  className,
  children,
  ...rest
}: TextLinkProps) {
  return (
    <a
      className={[styles.link, styles[tone], className].filter(Boolean).join(" ")}
      {...rest}
    >
      {children}
    </a>
  );
}
