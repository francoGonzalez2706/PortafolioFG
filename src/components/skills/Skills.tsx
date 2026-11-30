import { motion } from "framer-motion";
import type { CSSProperties } from "react";
import { skillGroups } from "./skillGroups";
import { useI18n } from "@i18n/context";
import styles from "./Skills.module.css";
import { SectionTitle } from "@components/ui/SectionTitle/SectionTitle";
import { SpotlightCard } from "@components/ui/SpotlightCard/SpotlightCard";
import { fadeUp, scaleIn, stagger, viewportOnce } from "@lib/motion";

export const Skills = () => {
  const { t } = useI18n();

  return (
    <section id="skillData" className={styles.section}>
      <div className="section-inner">
        <SectionTitle
          eyebrow={t.skills.eyebrow}
          title={t.skills.title}
          subtitle={t.skills.subtitle}
        />
        <motion.div
          className={styles.bento}
          variants={stagger(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {skillGroups.map((group) => {
            const copy = t.skills.groups[group.id];
            return (
              <SpotlightCard
                key={group.id}
                className={`${styles.card} ${styles[group.span]}`}
                style={{ "--spot-color": group.accent } as CSSProperties}
                variants={fadeUp}
                whileHover={{ y: -4 }}
              >
                <div className={styles.cardHeader}>
                  <span className={styles.icon} aria-hidden="true">
                    <i className={group.icon} />
                  </span>
                  <div>
                    <h3 className={styles.title}>{copy.title}</h3>
                    <p className={styles.blurb}>{copy.blurb}</p>
                  </div>
                </div>
                <motion.ul
                  className={styles.chips}
                  variants={stagger(0.04, 0.1)}
                >
                  {(copy.skills ?? group.skills).map((skill) => (
                    <motion.li
                      key={skill}
                      className={styles.chip}
                      variants={scaleIn}
                    >
                      {skill}
                    </motion.li>
                  ))}
                </motion.ul>
              </SpotlightCard>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};
