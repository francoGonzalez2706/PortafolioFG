import { AnimatePresence, motion } from "framer-motion";
import { useI18n } from "@i18n/context";
import { useTheme } from "@lib/theme";
import styles from "./ThemeToggle.module.css";

export const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();
  const { t } = useI18n();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      className={styles.toggle}
      onClick={toggleTheme}
      aria-label={isDark ? t.nav.toLight : t.nav.toDark}
      title={isDark ? t.nav.toLight : t.nav.toDark}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.i
          key={theme}
          className={isDark ? "ri-sun-line" : "ri-moon-line"}
          aria-hidden="true"
          initial={{ opacity: 0, rotate: -90, scale: 0.6 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: 90, scale: 0.6 }}
          transition={{ duration: 0.2 }}
        />
      </AnimatePresence>
    </button>
  );
};
