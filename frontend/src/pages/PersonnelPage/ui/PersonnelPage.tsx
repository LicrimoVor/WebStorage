import {ExternalProviders} from '@/widgets/ExternalProviders/ExternalProviders';

import { EmployeesTableWidget } from "@/widgets/EmployeesTable";

import styles from "./PersonnelPage.module.scss";

export function PersonnelPage() {
  return (
    <main className={styles.root}>
      <EmployeesTableWidget />
      <ExternalProviders />
    </main>
  );
}
