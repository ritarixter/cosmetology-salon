import { Intro } from "~/components/Intro/Intro";
import { TreatmentMarquee } from "../../components/TreatmentMarquee/TreatmentMarquee";
import { Procedures } from "~/components/Procedures/Procedures";
import styles from "./HomePage.module.scss";

export const HomePage = () => {
  return (
    <main className={styles.page}>
      <Intro />
      <TreatmentMarquee />
      <Procedures />

      {/* Следующие секции по макету */}
      <section id="about" className={styles.section} />
      <section id="training" className={styles.section} />
    </main>
  );
};
