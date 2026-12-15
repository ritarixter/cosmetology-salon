import { Intro } from "~/components/Intro/Intro";
import styles from "./HomePage.module.scss";

export const HomePage = () => {
  return (
    <main className={styles.page}>
      <Intro />

      {/* Секции по макету — следующие этапы */}
      <section id="procedures" className={styles.section} />
      <section id="about" className={styles.section} />
      <section id="training" className={styles.section} />
    </main>
  );
};
