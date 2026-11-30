import { Link } from "wouter";
import { useI18n } from "@i18n/context";
import styles from "./NotFound.module.css";

export const NotFound = () => {
  const { t } = useI18n();

  return (
    <main className={styles.page}>
      <p className={styles.code}>404</p>
      <h1 className={styles.title}>{t.notFound.title}</h1>
      <p className={styles.text}>{t.notFound.text}</p>
      <Link href="/" className={styles.back}>
        <i className="ri-arrow-left-line" aria-hidden="true" />
        {t.notFound.back}
      </Link>
    </main>
  );
};
