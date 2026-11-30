import styles from "./IconsSocialMedia.module.css";
import { socialLinks } from "@data/profile";
import { useI18n } from "@i18n/context";

export const IconsSocialMedia = () => {
  const { t } = useI18n();

  return (
    <ul className={styles.containerIcons} aria-label={t.hero.socialLabel}>
      {socialLinks.map((link) => (
        <li key={link.href}>
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.iconSocialMedia}
            aria-label={link.label}
          >
            <i className={link.icon} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
};
