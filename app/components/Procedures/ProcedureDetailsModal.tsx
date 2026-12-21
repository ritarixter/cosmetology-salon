import { useCallback, useEffect, useRef, useState } from "react";
import type { Procedure } from "./procedureData";
import styles from "./ProcedureDetailsModal.module.scss";

interface ProcedureDetailsModalProps {
  procedure: Procedure;
  onClose: () => void;
}

// Должно совпадать с длительностью анимации .closing в SCSS
const CLOSE_ANIMATION_MS = 240;

export function ProcedureDetailsModal({ procedure, onClose }: ProcedureDetailsModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const [isClosing, setIsClosing] = useState(false);

  // Сначала проигрываем анимацию закрытия, затем размонтируем окно
  const requestClose = useCallback(() => {
    if (closeTimerRef.current !== null) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      onClose();
      return;
    }

    setIsClosing(true);
    closeTimerRef.current = window.setTimeout(onClose, CLOSE_ANIMATION_MS);
  }, [onClose]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus({ preventScroll: true });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") requestClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [requestClose]);

  return (
    <div
      className={`${styles.backdrop} ${isClosing ? styles.closing : ""}`}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) requestClose();
      }}
    >
      <section
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="procedure-dialog-title"
      >
        <button
          ref={closeButtonRef}
          className={styles.closeButton}
          type="button"
          onClick={requestClose}
        >
          Закрыть
        </button>
        <img className={styles.image} src={procedure.detailImage} alt={procedure.title} />
        <div className={styles.content}>
          <h2 id="procedure-dialog-title" className={styles.title}>{procedure.title}</h2>
          <p className={styles.description}>{procedure.description}</p>
          <dl className={styles.details}>
            <div className={styles.detail}>
              <dt>Эффект от процедуры</dt>
              <dd>{procedure.effect}</dd>
            </div>
            {procedure.indications && (
              <div className={styles.detail}>
                <dt>Показания</dt>
                <dd>{procedure.indications}</dd>
              </div>
            )}
            <div className={styles.detail}>
              <dt>Уникальность процедуры</dt>
              <dd>{procedure.uniqueness}</dd>
            </div>
          </dl>
        </div>
      </section>
    </div>
  );
}
