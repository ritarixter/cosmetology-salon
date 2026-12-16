import { useCallback, useState } from "react";
import { Container } from "~/components/Container/Container";
import { ProcedureCard } from "~/components/ProcedureCard/ProcedureCard";
import { ProcedureDetailsModal } from "./ProcedureDetailsModal";
import { apparatusTreatments, cosmetologyTreatments, type Procedure } from "./procedureData";
import styles from "./Procedures.module.scss";

type Category = "cosmetology" | "apparatus";

export function Procedures() {
  const [category, setCategory] = useState<Category>("cosmetology");
  const [selectedTreatment, setSelectedTreatment] = useState<Procedure | null>(null);
  const isApparatus = category === "apparatus";
  const treatments = isApparatus ? apparatusTreatments : cosmetologyTreatments;
  const orderedCategories: Category[] = isApparatus
    ? ["apparatus", "cosmetology"]
    : ["cosmetology", "apparatus"];
  const closeDetails = useCallback(() => setSelectedTreatment(null), []);

  return (
    <section
      id="procedures"
      className={`${styles.section} ${isApparatus ? styles.apparatusSection : ""}`}
      aria-labelledby="procedures-title"
    >
      <Container>
        <h2
          id="procedures-title"
          className={`${styles.title} ${isApparatus ? styles.apparatusTitle : ""}`}
        >
          Процедуры
        </h2>

        <div
          className={`${styles.tabs} ${isApparatus ? styles.apparatusTabs : ""}`}
          role="tablist"
          aria-label="Направления процедур"
        >
          {orderedCategories.map((tabCategory) => {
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
          id="procedures-panel"
          className={`${styles.grid} ${isApparatus ? styles.apparatusGrid : ""}`}
          role="tabpanel"
          aria-labelledby={isApparatus ? "apparatus-tab" : "cosmetology-tab"}
          tabIndex={0}
        >
          {treatments.map((treatment) => (
            <ProcedureCard
              key={treatment.id}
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
