import { useEffect, useRef } from "react";
import type { Procedure } from "./procedureData";
import styles from "./ProcedureDetailsModal.module.scss";

interface ProcedureDetailsModalProps {
  procedure: Procedure;
  onClose: () => void;
}

export function ProcedureDetailsModal({ procedure, onClose }: ProcedureDetailsModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className={styles.backdrop}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="procedure-dialog-title"
      >
        <button ref={closeButtonRef} className={styles.closeButton} type="button" onClick={onClose}>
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
