import { useRef, useState, type FormEvent } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import { SectionTitle } from "@components/ui/SectionTitle/SectionTitle";
import { SpotlightCard } from "@components/ui/SpotlightCard/SpotlightCard";
import { CopyButton } from "@components/ui/CopyButton/CopyButton";
import { toast } from "@components/Toast/Toast";
import { profile } from "@data/profile";
import { useI18n } from "@i18n/context";
import { fadeUp, stagger, viewportOnce } from "@lib/motion";
import styles from "./ContactMe.module.css";

/** Suggests a line break before "@" so long emails wrap at a readable point. */
const withEmailBreak = (text: string) => {
  const at = text.indexOf("@");
  if (at <= 0) return text;
  return (
    <>
      {text.slice(0, at)}
      <wbr />
      {text.slice(at)}
    </>
  );
};

export const ContactMe = () => {
  const { t } = useI18n();
  const form = useRef<HTMLFormElement | null>(null);
  const [sending, setSending] = useState(false);

  const contactInfo = [
    {
      icon: "ri-map-pin-line",
      title: t.contact.labels.location,
      content: profile.location,
    },
    {
      icon: "ri-mail-line",
      title: t.contact.labels.email,
      content: profile.email,
      href: `mailto:${profile.email}`,
      copyable: true,
    },
    {
      icon: "ri-phone-line",
      title: t.contact.labels.phone,
      content: profile.phone,
      href: profile.phoneHref,
    },
  ];

  const sendEmail = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.current || sending) return;

    setSending(true);
    try {
      await emailjs.sendForm(
        import.meta.env.VITE_SERVICE_ID,
        import.meta.env.VITE_TEMPLATE_ID,
        form.current,
        { publicKey: import.meta.env.VITE_PUBLIC_KEY },
      );
      toast({ message: t.contact.toastSuccess, type: "success" });
      form.current.reset();
    } catch (error) {
      console.error("Contact form failed", error);
      toast({ message: t.contact.toastError, type: "error" });
    } finally {
      setSending(false);
    }
  };

  return (
    <section className={styles.section} id="contact">
      <div className="section-inner">
        <SectionTitle
          eyebrow={t.contact.eyebrow}
          title={t.contact.title}
          subtitle={t.contact.subtitle}
        />

        <motion.div
          className={styles.grid}
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <div className={styles.aside}>
            <SpotlightCard className={styles.card} variants={fadeUp}>
              <h3 className={styles.heading}>{t.contact.infoHeading}</h3>
              <ul className={styles.contactList}>
                {contactInfo.map((item) => (
                  <li key={item.icon} className={styles.contactItem}>
                    <span className={styles.icon} aria-hidden="true">
                      <i className={item.icon} />
                    </span>
                    <div>
                      <p className={styles.contactLabel}>{item.title}</p>
                      {item.href ? (
                        <a className={styles.contactValue} href={item.href}>
                          {withEmailBreak(item.content)}
                        </a>
                      ) : (
                        <p className={styles.contactValue}>{item.content}</p>
                      )}
                    </div>
                    {item.copyable && (
                      <CopyButton
                        value={item.content}
                        label={t.contact.copyEmail}
                        copiedLabel={t.contact.copied}
                      />
                    )}
                  </li>
                ))}
              </ul>
            </SpotlightCard>

            <SpotlightCard className={styles.card} variants={fadeUp}>
              <h3 className={styles.heading}>
                {t.contact.availabilityHeading}
              </h3>
              <p className={styles.paragraph}>
                <span className={styles.status}>
                  <span className={styles.statusDot} aria-hidden="true" />
                  {t.contact.availableWord}
                </span>{" "}
                {t.contact.availableRest}
              </p>
              <p className={styles.paragraph}>{t.contact.availabilityText}</p>
            </SpotlightCard>
          </div>

          <SpotlightCard
            className={`${styles.card} ${styles.formCard}`}
            variants={fadeUp}
          >
            <form ref={form} onSubmit={sendEmail} className={styles.form}>
              <div className={styles.row}>
                <div className={styles.field}>
                  <label htmlFor="contact-name">{t.contact.form.name}</label>
                  <input
                    id="contact-name"
                    type="text"
                    name="user_name"
                    autoComplete="name"
                    placeholder={t.contact.form.namePlaceholder}
                    required
                  />
                </div>
                <div className={styles.field}>
                  <label htmlFor="contact-email">{t.contact.form.email}</label>
                  <input
                    id="contact-email"
                    type="email"
                    name="user_email"
                    autoComplete="email"
                    placeholder={t.contact.form.emailPlaceholder}
                    required
                  />
                </div>
              </div>
              <div className={styles.field}>
                <label htmlFor="contact-subject">
                  {t.contact.form.subject}
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  name="Subject"
                  placeholder={t.contact.form.subjectPlaceholder}
                />
              </div>
              <div className={styles.field}>
                <label htmlFor="contact-message">
                  {t.contact.form.message}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={6}
                  placeholder={t.contact.form.messagePlaceholder}
                  required
                />
              </div>
              <motion.button
                className={styles.sendBtn}
                type="submit"
                disabled={sending}
                aria-busy={sending}
                whileHover={sending ? undefined : { y: -2 }}
                whileTap={sending ? undefined : { scale: 0.98 }}
              >
                <i
                  className={
                    sending ? "ri-loader-4-line" : "ri-send-plane-line"
                  }
                  aria-hidden="true"
                />
                {sending ? t.contact.form.sending : t.contact.form.send}
              </motion.button>
            </form>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
};
