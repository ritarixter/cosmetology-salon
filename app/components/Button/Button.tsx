import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";
import styles from "./Button.module.scss";

/**
 * Варианты из дизайн-системы:
 *  - primary   — тёмная заливка (#292621), белый текст: «Посмотреть процедуры»
 *  - secondary — белая заливка, обводка #D9CCBA: «Подробнее»
 *  - outlineLight — полупрозрачная, светлый текст: CTA в хэдере
 *  - glass     — стекло с белой обводкой
 *  - softGlass — приглушённая полупрозрачная заливка: CTA в футере
 *  - textLight — светлый текстовый CTA поверх фотографии
 */
export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outlineLight"
  | "glass"
  | "softGlass"
  | "textLight";
export type ButtonSize = "md" | "lg";

interface CommonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  isLoading?: boolean;
  className?: string;
  children: ReactNode;
}

type ButtonAsButton = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type ButtonAsLink = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    fullWidth = false,
    isLoading = false,
    className,
    children,
    ...rest
  } = props;

  const classes = [
    styles.button,
    styles[variant],
    styles[size],
    fullWidth ? styles.fullWidth : "",
    isLoading ? styles.loading : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      {isLoading ? (
        <span className={styles.spinnerWrapper} aria-hidden="true">
          <span className={styles.spinner} />
        </span>
      ) : null}
      <span className={isLoading ? styles.contentHidden : styles.content}>
        {children}
      </span>
    </>
  );

  if (typeof rest.href === "string") {
    const anchorProps = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a className={classes} {...anchorProps}>
        {content}
      </a>
    );
  }

  const {
    type = "button",
    disabled,
    ...buttonProps
  } = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  const isDisabled = disabled || isLoading;

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={isLoading || undefined}
      className={classes}
      {...buttonProps}
    >
      {content}
    </button>
  );
}
