import { useCallback, useState } from "react";
import { Container } from "~/components/Container/Container";
import { ProcedureCard } from "~/components/ProcedureCard/ProcedureCard";
import { useReveal } from "~/components/Reveal/Reveal";
import { ProcedureDetailsModal } from "./ProcedureDetailsModal";
import { apparatusTreatments, cosmetologyTreatments, type Procedure } from "./procedureData";
import styles from "./Procedures.module.scss";

type Category = "cosmetology" | "apparatus";

export function Procedures() {
  const [category, setCategory] = useState<Category>("cosmetology");
  const [selectedTreatment, setSelectedTreatment] = useState<Procedure | null>(null);
  const isApparatus = category === "apparatus";
  const treatments = isApparatus ? apparatusTreatments : cosmetologyTreatments;
  const categories: Category[] = ["cosmetology", "apparatus"];
  const closeDetails = useCallback(() => setSelectedTreatment(null), []);
  // Карточки появляются, когда сетка впервые попадает во вьюпорт
  const { ref: gridRef, isVisible: isGridVisible } = useReveal<HTMLDivElement>({
    threshold: 0.1,
  });

  return (
    <section
      id="procedures"
      className={`${styles.section} ${isApparatus ? styles.apparatusSection : ""}`}
      aria-labelledby="procedures-title"
    >
      <Container>
        <h2 id="procedures-title" className={styles.title}>
          Процедуры
        </h2>

        <div
          className={`${styles.tabs} ${isApparatus ? styles.apparatusTabs : ""}`}
          role="tablist"
          aria-label="Направления процедур"
        >
          {categories.map((tabCategory) => {
            const isActive = category === tabCategory;
            const tabId = tabCategory === "cosmetology" ? "cosmetology-tab" : "apparatus-tab";

            return (
              <button
                key={tabCategory}
                id={tabId}
                className={`${styles.tab} ${isActive ? styles.activeTab : ""}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls="procedures-panel"
                onClick={() => setCategory(tabCategory)}
              >
                {tabCategory === "cosmetology" ? "Косметология" : "Аппаратная косметология"}
              </button>
            );
          })}
        </div>

        <div
          ref={gridRef}
          id="procedures-panel"
          className={`${styles.grid} ${isApparatus ? styles.apparatusGrid : ""} ${
            isGridVisible ? styles.gridVisible : ""
          }`}
          role="tabpanel"
          aria-labelledby={isApparatus ? "apparatus-tab" : "cosmetology-tab"}
          tabIndex={0}
        >
          {treatments.map((treatment, index) => (
            <ProcedureCard
              // Категория в ключе пересоздаёт карточки при смене вкладки,
              // и анимация появления проигрывается заново
              key={`${category}-${treatment.id}`}
              className={styles.card}
              style={{ ["--card-delay" as string]: `${index * 90}ms` }}
              title={treatment.title}
              image={treatment.image}
              variant={isApparatus ? "apparatus" : "standard"}
              onMoreClick={() => setSelectedTreatment(treatment)}
            />
          ))}
        </div>
      </Container>
      {selectedTreatment && (
        <ProcedureDetailsModal procedure={selectedTreatment} onClose={closeDetails} />
      )}
    </section>
  );
}
