import { Intro } from "~/components/Intro/Intro";
import { TreatmentMarquee } from "../../components/TreatmentMarquee/TreatmentMarquee";
import { Procedures } from "~/components/Procedures/Procedures";
import { AboutSection } from "~/components/AboutSection/AboutSection";
import { TrainingSection } from "~/components/TrainingSection/TrainingSection";
import styles from "./HomePage.module.scss";

export const HomePage = () => {
  return (
    <main className={styles.page}>
      <Intro />
      <TreatmentMarquee />
      <Procedures />
      <AboutSection />
      <TrainingSection />
    </main>
  );
};
