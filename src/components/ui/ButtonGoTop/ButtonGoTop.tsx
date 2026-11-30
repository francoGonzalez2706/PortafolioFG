import styles from "./ButtonGoTop.module.css";
import { useI18n } from "@i18n/context";
type Props = {
  scrollToTop: () => void;
};

export const ButtonGoTop = ({ scrollToTop }: Props) => {
  const { t } = useI18n();
  return (
    <button
      onClick={scrollToTop}
      className={styles.btnGoTop}
      aria-label={t.goTop}
      type="button"
    >
      <i className="ri-arrow-up-line" aria-hidden="true"></i>
    </button>
  );
};
