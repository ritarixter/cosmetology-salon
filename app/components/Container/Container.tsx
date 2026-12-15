import type { ElementType, ReactNode } from "react";
import styles from "./Container.module.scss";

interface ContainerProps {
  as?: ElementType;
  className?: string;
  children: ReactNode;
}

/** Горизонтальная сетка страницы: макет 1920, контент 1664, поля 128. */
export function Container({
  as: Tag = "div",
  className,
  children,
}: ContainerProps) {
  return (
    <Tag className={[styles.container, className].filter(Boolean).join(" ")}>
      {children}
    </Tag>
  );
}
