import { useEffect, useState } from "react";
import styles from "./Footer.module.css";
import { iteronUrl, profile, sectionIds, socialLinks } from "@data/profile";
import { useI18n } from "@i18n/context";

const useLocalTime = (locale: string) => {
  const format = () =>
    new Intl.DateTimeFormat(locale, {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: profile.timeZone,
    }).format(new Date());

  const [time, setTime] = useState(format);

  useEffect(() => {
    setTime(format());
    const id = window.setInterval(() => setTime(format()), 30_000);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locale]);

  return time;
};

export default function Footer() {
  const { t, lang } = useI18n();
  const time = useLocalTime(t.meta.htmlLang);
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className="section-inner">
        <div className={styles.grid}>
          <div className={styles.brandCol}>
            <a href="#top" className={styles.brand}>
              <span className={styles.monogram} aria-hidden="true">
                FG
              </span>
              <span>
                Franco<span className={styles.dot}>.</span>
              </span>
            </a>
            <p className={styles.muted}>{t.footer.tagline}</p>
            <p className={styles.clock}>
              <span className={styles.liveDot} aria-hidden="true" />
              {profile.location} · <time>{time}</time> {t.footer.localTime}
            </p>
          </div>

          <nav aria-labelledby="footer-nav">
            <h3 id="footer-nav" className={styles.colHeading}>
              {t.footer.navHeading}
            </h3>
            <ul className={styles.list}>
              {sectionIds.map((id) => (
                <li key={id}>
                  <a href={`#${id}`} className={styles.link}>
                    {t.nav[id]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className={styles.colHeading}>{t.footer.socialHeading}</h3>
            <ul className={styles.list}>
              {[
                ...socialLinks,
                { label: "Iteron", icon: "ri-global-line", href: iteronUrl },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.link}
                  >
                    <i className={link.icon} aria-hidden="true" />
                    {link.label}
                    <i
                      className={`ri-arrow-right-up-line ${styles.external}`}
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>
            © {year} {profile.name}. {t.footer.rights}
          </p>
          <p className={styles.builtWith} lang={lang}>
            {t.footer.builtWith}
          </p>
          <a href="#top" className={styles.backToTop}>
            {t.footer.backToTop}
            <i className="ri-arrow-up-line" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
