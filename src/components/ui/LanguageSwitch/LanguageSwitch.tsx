import { motion } from "framer-motion";
import { useI18n } from "@i18n/context";
import type { Lang } from "@i18n/types";
import styles from "./LanguageSwitch.module.css";

const options: { value: Lang; label: string; name: string }[] = [
  { value: "en", label: "EN", name: "English" },
  { value: "es", label: "ES", name: "Español" },
];

type Props = { layoutId?: string };

/** Segmented EN/ES control; the active pill slides between options. */
export const LanguageSwitch = ({ layoutId = "lang-pill" }: Props) => {
  const { lang, setLang, t } = useI18n();

  return (
    <div className={styles.switch} role="group" aria-label={t.meta.switchLabel}>
      {options.map((option) => {
        const active = option.value === lang;
        return (
          <button
            key={option.value}
            type="button"
            lang={option.value}
            className={`${styles.option} ${active ? styles.active : ""}`}
            aria-pressed={active}
            aria-label={option.name}
            onClick={() => setLang(option.value)}
          >
            {active && (
              <motion.span
                layoutId={layoutId}
                className={styles.pill}
                transition={{ type: "spring", stiffness: 500, damping: 35 }}
              />
            )}
            <span className={styles.label}>{option.label}</span>
          </button>
        );
      })}
    </div>
  );
};
