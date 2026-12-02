
import { TechnologicalProcessesWidget } from "@/widgets/TechnologicalProcesses";

import styles from "./TechnologicalProcessesPage.module.scss";

export function TechnologicalProcessesPage() {
  return (
    <main className={styles.root}>
      <TechnologicalProcessesWidget />
    </main>
  );
}
