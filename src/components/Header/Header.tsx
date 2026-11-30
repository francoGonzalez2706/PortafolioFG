import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "framer-motion";
import styles from "./Header.module.css";
import { downloadCV } from "../../utils";
import { MobileMenu } from "./MobileMenu/MobileMenu";
import { LanguageSwitch } from "@components/ui/LanguageSwitch/LanguageSwitch";
import { ThemeToggle } from "@components/ui/ThemeToggle/ThemeToggle";
import { sectionIds } from "@data/profile";
import { useI18n } from "@i18n/context";

type Props = {
  activeSection: string;
};

export const Header = ({ activeSection }: Props) => {
  const { t, lang } = useI18n();
  const [isScrolled, setIsScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40 });

  // Compact on scroll; hide while scrolling down, reveal on any scroll up.
  useMotionValueEvent(scrollY, "change", (current) => {
    const previous = scrollY.getPrevious() ?? 0;
    setIsScrolled(current > 40);
    setHidden(current > previous && current > 240);
  });

  const navItems = sectionIds.map((id) => ({ id, label: t.nav[id] }));

  return (
    <>
      <motion.header
        className={styles.header}
        animate={{ y: hidden && !mobileOpen ? "-120%" : "0%" }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        <div
          className={`${styles.bar} ${isScrolled ? styles.barScrolled : ""}`}
        >
          <a href="#top" className={styles.brand} aria-label="Franco Gonzalez">
            <span className={styles.monogram} aria-hidden="true">
              FG
            </span>
            <span className={styles.brandText}>
              Franco<span className={styles.brandDot}>.</span>
            </span>
          </a>

          <nav className={styles.nav} aria-label={t.nav.primary}>
            <ul className={styles.navList}>
              {navItems.map((item) => {
                const active = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className={`${styles.navLink} ${active ? styles.navLinkActive : ""}`}
                      aria-current={active ? "location" : undefined}
                    >
                      {active && (
                        <motion.span
                          layoutId="nav-active"
                          className={styles.navPill}
                          transition={{
                            type: "spring",
                            stiffness: 450,
                            damping: 35,
                          }}
                        />
                      )}
                      <span className={styles.navLabel}>{item.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className={styles.actions}>
            <div className={styles.desktopOnly}>
              <LanguageSwitch />
            </div>
            <ThemeToggle />
            <motion.button
              type="button"
              onClick={() => downloadCV(lang)}
              className={`${styles.resume} ${styles.desktopOnly}`}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.96 }}
            >
              <i className="ri-file-download-line" aria-hidden="true" />
              {t.nav.resume}
            </motion.button>
            <button
              ref={menuButtonRef}
              type="button"
              className={styles.menuButton}
              onClick={() => setMobileOpen(true)}
              aria-label={t.nav.openMenu}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
            >
              <i className="ri-menu-4-line" aria-hidden="true" />
            </button>
          </div>

          <motion.span
            className={styles.progress}
            style={{ scaleX: progress }}
            aria-hidden="true"
          />
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <MobileMenu
            navItems={navItems}
            activeSection={activeSection}
            onClose={() => setMobileOpen(false)}
            returnFocusRef={menuButtonRef}
          />
        )}
      </AnimatePresence>
    </>
  );
};
