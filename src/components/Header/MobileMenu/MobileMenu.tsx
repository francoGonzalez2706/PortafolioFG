import { useEffect, useRef, type RefObject } from "react";
import { motion } from "framer-motion";
import styles from "./MobileMenu.module.css";
import { downloadCV } from "../../../utils";
import { LanguageSwitch } from "@components/ui/LanguageSwitch/LanguageSwitch";
import { ThemeToggle } from "@components/ui/ThemeToggle/ThemeToggle";
import { socialLinks, type SectionId } from "@data/profile";
import { useI18n } from "@i18n/context";
import { ease } from "@lib/motion";

type Props = {
  navItems: { id: SectionId; label: string }[];
  activeSection: string;
  onClose: () => void;
  /** Element that regains focus when the menu closes (the menu button). */
  returnFocusRef: RefObject<HTMLButtonElement | null>;
};

export const MobileMenu = ({
  navItems,
  activeSection,
  onClose,
  returnFocusRef,
}: Props) => {
  const { t, lang } = useI18n();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const returnTo = returnFocusRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      returnTo?.focus();
    };
  }, [onClose, returnFocusRef]);

  return (
    <div className={styles.root}>
      <motion.div
        className={styles.backdrop}
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
      />
      <motion.aside
        id="mobile-menu"
        className={styles.panel}
        role="dialog"
        aria-modal="true"
        aria-label={t.nav.primary}
        initial={{ x: "100%" }}
        animate={{ x: 0, transition: { duration: 0.35, ease: ease.out } }}
        exit={{ x: "100%", transition: { duration: 0.25, ease: ease.inOut } }}
      >
        <div className={styles.top}>
          <LanguageSwitch layoutId="lang-pill-mobile" />
          <button
            ref={closeRef}
            type="button"
            className={styles.close}
            onClick={onClose}
            aria-label={t.nav.closeMenu}
          >
            <i className="ri-close-line" aria-hidden="true" />
          </button>
        </div>

        <motion.ul
          className={styles.links}
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.05, delayChildren: 0.1 },
            },
          }}
        >
          {navItems.map((item, index) => {
            const active = activeSection === item.id;
            return (
              <motion.li
                key={item.id}
                variants={{
                  hidden: { opacity: 0, x: 24 },
                  visible: { opacity: 1, x: 0, transition: { ease: ease.out } },
                }}
              >
                <a
                  href={`#${item.id}`}
                  onClick={onClose}
                  className={`${styles.link} ${active ? styles.linkActive : ""}`}
                  aria-current={active ? "location" : undefined}
                >
                  <span className={styles.index}>0{index + 1}</span>
                  {item.label}
                </a>
              </motion.li>
            );
          })}
        </motion.ul>

        <div className={styles.bottom}>
          <div className={styles.row}>
            <ThemeToggle />
            <button
              type="button"
              className={styles.resume}
              onClick={() => {
                downloadCV(lang);
                onClose();
              }}
            >
              <i className="ri-file-download-line" aria-hidden="true" />
              {t.nav.resume}
            </button>
          </div>
          <ul className={styles.socials}>
            {socialLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  className={styles.social}
                >
                  <i className={link.icon} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </motion.aside>
    </div>
  );
};
