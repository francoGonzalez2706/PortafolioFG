import { motion } from "framer-motion";
import { SectionTitle } from "@components/ui/SectionTitle/SectionTitle";
import styles from "./AboutMe.module.css";
import aboutImg from "@assets/AboutImg.avif";
import { downloadCV } from "../../utils";
import { fadeUp, scaleIn, stagger, viewportOnce } from "@lib/motion";
import { profile } from "@data/profile";
import { useI18n } from "@i18n/context";

export const AboutMe = () => {
  const { t, lang } = useI18n();
  const years = new Date().getFullYear() - profile.careerStartYear;

  const facts = [
    { label: t.about.facts.name, value: profile.name },
    { label: t.about.facts.location, value: profile.location },
    { label: t.about.facts.email, value: profile.email, wide: true },
    {
      label: t.about.facts.availability,
      value: t.about.availabilityValue,
      highlight: true,
      wide: true,
    },
  ];

  return (
    <section className={styles.section} id="about">
      <div className="section-inner">
        <SectionTitle
          eyebrow={t.about.eyebrow}
          title={t.about.title}
          subtitle={t.about.subtitle}
        />

        <motion.div
          className={styles.grid}
          variants={stagger(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <motion.figure className={styles.media} variants={scaleIn}>
            <img
              src={aboutImg}
              alt={t.about.imageAlt}
              className={styles.image}
              loading="lazy"
            />
            <figcaption className={styles.yearsBadge}>
              <span className={styles.yearsNumber}>{years}+</span>
              <span className={styles.yearsLabel}>
                {t.about.yearsLine1}
                <br />
                {t.about.yearsLine2}
              </span>
            </figcaption>
          </motion.figure>

          <motion.div className={styles.content} variants={stagger(0.08)}>
            <motion.p className={styles.lead} variants={fadeUp}>
              {t.about.lead}
            </motion.p>
            {t.about.paragraphs.map((paragraph) => (
              <motion.p key={paragraph} variants={fadeUp}>
                {paragraph}
              </motion.p>
            ))}

            <motion.dl className={styles.facts} variants={stagger(0.06)}>
              {facts.map((item) => (
                <motion.div
                  key={item.label}
                  className={`${styles.fact} ${item.wide ? styles.factWide : ""}`}
                  variants={fadeUp}
                >
                  <dt>{item.label}</dt>
                  <dd className={item.highlight ? styles.available : undefined}>
                    {item.highlight && (
                      <span className={styles.dot} aria-hidden="true" />
                    )}
                    {item.value}
                  </dd>
                </motion.div>
              ))}
            </motion.dl>

            <motion.button
              type="button"
              variants={fadeUp}
              onClick={() => downloadCV(lang)}
              className={styles.cvButton}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              <i className="ri-download-line" aria-hidden="true" />
              {t.about.downloadCv}
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
