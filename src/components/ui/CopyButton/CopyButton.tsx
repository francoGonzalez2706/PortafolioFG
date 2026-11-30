import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import styles from "./CopyButton.module.css";

type Props = {
  value: string;
  label: string;
  copiedLabel: string;
};

/** Icon button that copies `value` and briefly confirms it. */
export const CopyButton = ({ value, label, copiedLabel }: Props) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const id = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(id);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
    } catch {
      // Clipboard can be unavailable (insecure context); the mailto link still works.
    }
  };

  return (
    <span className={styles.wrapper}>
      <button
        type="button"
        className={`${styles.button} ${copied ? styles.done : ""}`}
        onClick={copy}
        aria-label={label}
        title={label}
      >
        <i
          className={copied ? "ri-check-line" : "ri-file-copy-line"}
          aria-hidden="true"
        />
      </button>
      <span className={styles.srOnly} aria-live="polite">
        {copied ? copiedLabel : ""}
      </span>
      <AnimatePresence>
        {copied && (
          <motion.span
            className={styles.bubble}
            aria-hidden="true"
            initial={{ opacity: 0, y: 4, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.15 }}
          >
            {copiedLabel}
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
};
