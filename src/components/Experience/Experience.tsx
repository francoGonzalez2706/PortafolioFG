import { useId, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import styles from "./Experience.module.css";
import {
  experienceData,
  formatMonth,
  type ExperienceMeta,
} from "./ExperienceData";
import { SectionTitle } from "@components/ui/SectionTitle/SectionTitle";
import { SpotlightCard } from "@components/ui/SpotlightCard/SpotlightCard";
import { useI18n } from "@i18n/context";
import {
  duration,
  ease,
  fadeUp,
  scaleIn,
  stagger,
  viewportOnce,
} from "@lib/motion";

const VISIBLE_RESPONSIBILITIES = 3;

const ExperienceItem = ({ job }: { job: ExperienceMeta }) => {
  const { t } = useI18n();
  const copy = t.experience.items[job.id];
  const locale = t.meta.htmlLang;
  const isCurrent = !job.end;
  const [expanded, setExpanded] = useState(false);
  const listId = useId();

  // Hiding a single item behind a toggle costs more than it saves.
  const visibleCount =
    copy.responsibilities.length > VISIBLE_RESPONSIBILITIES + 1
      ? VISIBLE_RESPONSIBILITIES
      : copy.responsibilities.length;
  const pinned = copy.responsibilities.slice(0, visibleCount);
  const extra = copy.responsibilities.slice(visibleCount);

  return (
    <motion.li
      className={styles.item}
      variants={stagger(0.06)}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
    >
      <motion.span
        className={`${styles.dot} ${isCurrent ? styles.dotCurrent : ""}`}
        variants={scaleIn}
        aria-hidden="true"
      />

      <SpotlightCard className={styles.card} variants={fadeUp}>
        <header className={styles.cardHeader}>
          <div>
            <h3 className={styles.position}>{copy.position}</h3>
            <p className={styles.company}>
              {job.companyUrl ? (
                <a
                  href={job.companyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.companyLink}
                >
                  {copy.company ?? job.company}
                  <i className="ri-arrow-right-up-line" aria-hidden="true" />
                  <span className={styles.srOnly}>
                    {" "}
                    ({t.experience.opensInNewTab})
                  </span>
                </a>
              ) : (
                (copy.company ?? job.company)
              )}
            </p>
          </div>
          <div className={styles.meta}>
            <span className={styles.period}>
              <time dateTime={job.start}>{formatMonth(job.start, locale)}</time>
              {" – "}
              {job.end ? (
                <time dateTime={job.end}>{formatMonth(job.end, locale)}</time>
              ) : (
                t.experience.present
              )}
            </span>
            {isCurrent && (
              <span className={styles.current}>{t.experience.current}</span>
            )}
          </div>
        </header>

        <p className={styles.description}>{copy.description}</p>

        {copy.highlights && (
          <motion.ul className={styles.highlights} variants={stagger(0.05)}>
            {copy.highlights.map((h) => (
              <motion.li
                key={h.name}
                className={styles.highlight}
                variants={fadeUp}
              >
                <span className={styles.highlightName}>{h.name}</span>
                <span className={styles.highlightSummary}>{h.summary}</span>
              </motion.li>
            ))}
          </motion.ul>
        )}

        <ul className={styles.responsibilities} id={listId}>
          {pinned.map((item) => (
            <li key={item}>{item}</li>
          ))}
          <AnimatePresence initial={false}>
            {expanded &&
              extra.map((item, i) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, y: -6 }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    transition: {
                      duration: duration.fast,
                      delay: i * 0.03,
                      ease: ease.out,
                    },
                  }}
                  exit={{ opacity: 0, transition: { duration: 0.12 } }}
                >
                  {item}
                </motion.li>
              ))}
          </AnimatePresence>
        </ul>

        {extra.length > 0 && (
          <button
            type="button"
            className={styles.toggle}
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            aria-controls={listId}
          >
            {expanded
              ? t.experience.showLess
              : t.experience.showMore(extra.length)}
            <i
              className={`ri-arrow-down-s-line ${expanded ? styles.toggleIconOpen : ""}`}
              aria-hidden="true"
            />
          </button>
        )}

        <ul
          className={styles.technologies}
          aria-label={t.experience.technologies}
        >
          {job.technologies.map((tech) => (
            <li key={tech} className={styles.tech}>
              {tech}
            </li>
          ))}
        </ul>
      </SpotlightCard>
    </motion.li>
  );
};

export const Experience = () => {
  const { t } = useI18n();
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 60%"],
  });
  // Spring keeps the progress line smooth on wheel/trackpad scroll.
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section className={styles.sectionExperience} id="experience">
      <div className="section-inner">
        <SectionTitle
          eyebrow={t.experience.eyebrow}
          title={t.experience.title}
          subtitle={t.experience.subtitle}
        />
        <div className={styles.timeline} ref={timelineRef}>
          <span className={styles.rail} aria-hidden="true">
            <motion.span
              className={styles.railProgress}
              style={{ scaleY: progress }}
            />
          </span>
          <ol className={styles.list}>
            {experienceData.map((job) => (
              <ExperienceItem key={job.id} job={job} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};
