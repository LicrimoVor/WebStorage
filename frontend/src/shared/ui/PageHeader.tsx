import type {ReactNode} from 'react';
import {PageHelp} from './PageHelp';
import styles from './PageHeader.module.scss';

interface PageHeaderProps {
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  back?: ReactNode;
}

export function PageHeader({title, description, actions, back}: PageHeaderProps) {
  return <header className={styles.header}>
    <div className={styles.heading}>
      {back && <div className={styles.back}>{back}</div>}
      <div className={styles.titleRow}><h1>{title}</h1><PageHelp /></div>
      {description && <div className={styles.description}>{description}</div>}
    </div>
    {actions && <div className={styles.actions}>{actions}</div>}
  </header>;
}
