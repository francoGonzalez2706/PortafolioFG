import { motion } from "framer-motion";
import styles from "./SectionTitle.module.css";
import { duration, ease, fadeUp, stagger, viewportOnce } from "@lib/motion";

type Props = {
  /** Small label above the title, e.g. "01 · About". */
  eyebrow: string;
  title: string;
  subtitle: string;
};

export const SectionTitle = ({ eyebrow, title, subtitle }: Props) => (
  <motion.header
    className={styles.sectionTitle}
    variants={stagger(0.08)}
    initial="hidden"
    whileInView="visible"
    viewport={viewportOnce}
  >
    <motion.p className={styles.eyebrow} variants={fadeUp}>
      <motion.span
        className={styles.line}
        aria-hidden="true"
        variants={{
          hidden: { scaleX: 0 },
          visible: {
            scaleX: 1,
            transition: { duration: duration.slow, ease: ease.out },
          },
        }}
      />
      {eyebrow}
    </motion.p>
    <motion.h2 className={styles.title} variants={fadeUp}>
      {title}
    </motion.h2>
    <motion.p className={styles.subtitle} variants={fadeUp}>
      {subtitle}
    </motion.p>
  </motion.header>
);
