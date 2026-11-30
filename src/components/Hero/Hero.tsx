import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import styles from "./Hero.module.css";
import compImg from "@assets/comp.avif";
import portrait from "@assets/portrait.webp";
import { IconsSocialMedia } from "@components/ui/IconsSocialMedia/IconsSocialMedia";
import { duration, ease, fadeUp, stagger } from "@lib/motion";
import { useI18n } from "@i18n/context";

const word = {
  hidden: { opacity: 0, y: "0.4em" },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: duration.slow, ease: ease.out },
  },
};

export const Hero = () => {
  const { t, lang } = useI18n();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  // Subtle parallax: background drifts slower than the page, content fades out.
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section id="top" className={styles.containerHero} ref={sectionRef}>
      <motion.div
        className={styles.backgroundImg}
        style={{ backgroundImage: `url(${compImg})`, y: bgY }}
        aria-hidden="true"
      />
      <motion.div
        className={styles.ContainerPresentation}
        style={{ opacity: contentOpacity }}
      >
        <motion.div
          className={styles.PersonalInfoCont}
          variants={stagger(0.12, 0.1)}
          initial="hidden"
          animate="visible"
        >
          <motion.div className={styles.TitleDeveloper} variants={fadeUp}>
            <motion.div
              className={styles.bars}
              style={{ originX: 0 }}
              variants={{
                hidden: { scaleX: 0 },
                visible: {
                  scaleX: 1,
                  transition: { duration: duration.slow, ease: ease.out },
                },
              }}
            />
            <h2 className={styles.developer}>{t.hero.role}</h2>
          </motion.div>

          <motion.h1
            className={styles.title}
            variants={stagger(0.08)}
            aria-label={t.hero.titleWords.join(" ")}
          >
            {t.hero.titleWords.map((w) => (
              <span
                key={`${lang}-${w}`}
                className={styles.wordMask}
                aria-hidden="true"
              >
                <motion.span
                  className={styles.word}
                  variants={word}
                  style={
                    w === t.hero.highlightWord
                      ? { color: "var(--primary)" }
                      : undefined
                  }
                >
                  {w}
                </motion.span>
              </span>
            ))}
          </motion.h1>

          <motion.p className={styles.description} variants={fadeUp}>
            {t.hero.description}
          </motion.p>

          <motion.div className={styles.containerBtns} variants={fadeUp}>
            <motion.a
              href="#contact"
              className={`${styles.btn} ${styles.getTouchBtn}`}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              {t.hero.ctaContact}
            </motion.a>
            <motion.a
              href="#experience"
              className={`${styles.btn} ${styles.myWorkBtn}`}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              {t.hero.ctaWork}
            </motion.a>
          </motion.div>

          <motion.div variants={fadeUp}>
            <IconsSocialMedia />
          </motion.div>
        </motion.div>

        <motion.div
          className={styles.containerImg}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: duration.slow + 0.2,
            ease: ease.out,
            delay: 0.25,
          }}
        >
          <div className={styles.portraitFrame}>
            <img
              src={portrait}
              alt={t.hero.photoAlt}
              className={styles.FGimg}
              width={720}
              height={900}
              fetchPriority="high"
            />
            <motion.span
              className={styles.statusChip}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: duration.base,
                ease: ease.out,
                delay: 0.9,
              }}
            >
              <span className={styles.statusDot} aria-hidden="true" />
              {t.hero.openToWork}
            </motion.span>
          </div>
        </motion.div>
      </motion.div>

      <div className={styles.arrowAbout}>
        <a href="#about" aria-label={t.hero.scrollDown}>
          <i className="ri-arrow-down-line" aria-hidden="true"></i>
        </a>
      </div>
    </section>
  );
};
