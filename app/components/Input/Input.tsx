import {
  type InputHTMLAttributes,
  type ReactNode,
  useId,
  forwardRef,
} from "react";
import styles from "./Input.module.scss";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  icon?: ReactNode;
  onIconClick?: () => void;
  wrapperClassName?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    label,
    error,
    hint,
    icon,
    onIconClick,
    wrapperClassName,
    id: externalId,
    className,
    disabled,
    ...rest
  },
  ref,
) {
  const generatedId = useId();
  const id = externalId ?? generatedId;
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;

  const describedBy =
    [error ? errorId : "", hint ? hintId : ""].filter(Boolean).join(" ") ||
    undefined;

  return (
    <div
      className={[
        styles.wrapper,
        error ? styles.hasError : "",
        disabled ? styles.isDisabled : "",
        wrapperClassName ?? "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {label ? (
        <label className={styles.label} htmlFor={id}>
          {label}
        </label>
      ) : null}

      <div className={styles.inputWrapper}>
        <input
          ref={ref}
          id={id}
          disabled={disabled}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={describedBy}
          className={[
            styles.input,
            icon ? styles.withIcon : "",
            className ?? "",
          ]
            .filter(Boolean)
            .join(" ")}
          {...rest}
        />

        {icon ? (
          <button
            type="button"
            className={styles.iconButton}
            onClick={onIconClick}
            tabIndex={onIconClick ? 0 : -1}
            aria-label="Toggle field action"
            disabled={disabled}
          >
            {icon}
          </button>
        ) : null}
      </div>

      <span
        id={errorId}
        className={[styles.error, error ? styles.errorVisible : ""]
          .filter(Boolean)
          .join(" ")}
        role="alert"
        aria-live="polite"
      >
        {error || "\u00A0"}
      </span>

      {!error && hint ? (
        <span id={hintId} className={styles.hint}>
          {hint}
        </span>
      ) : null}
    </div>
  );
});
