import {useEffect, useRef, type PropsWithChildren} from 'react';
import {useLocation} from 'react-router-dom';
import styles from './App.module.scss';

export function AppContent({children}: PropsWithChildren) {
  const {pathname} = useLocation();
  const content = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (content.current) content.current.scrollTop = 0;
  }, [pathname]);
  return <div ref={content} className={styles.content} data-app-scroll>{children}</div>;
}
