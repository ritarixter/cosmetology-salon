import type { CSSProperties } from "react";
import styles from "./ProcedureCard.module.scss";

interface ProcedureCardProps {
  title: string;
  image: string;
  variant?: "standard" | "apparatus";
  onMoreClick: () => void;
  className?: string;
  style?: CSSProperties;
}

export function ProcedureCard({
  title,
  image,
  variant = "standard",
  onMoreClick,
  className,
  style,
}: ProcedureCardProps) {
  const cardClassName = [
    styles.card,
    variant === "apparatus" ? styles.apparatusCard : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <article className={cardClassName} style={style}>
      <img className={styles.image} src={image} alt="" />
      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>
        <button className={styles.moreButton} type="button" onClick={onMoreClick}>
          Подробнее
        </button>
      </div>
    </article>
  );
}
