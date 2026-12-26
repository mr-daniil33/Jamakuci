import styles from "./Footer.module.css";
import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <Image
        className={styles.footer__logo}
        src="/images/logo.webp"
        alt="Логотип Jamakuci"
        width={781}
        height={783}
        sizes="clamp(62px, 5vw, 72px)"
      />
      <Link
        href="/contacts"
        className={`${styles.footer__title} interactive-icon`}
      >
        контакты
      </Link>
      <Image
        className={styles.footer__watermark}
        src="/images/watermark.webp"
        alt="Вотермарка Jamakuci"
        width={2048}
        height={2048}
        sizes="clamp(54px, 4vw, 64px)"
      />
    </footer>
  );
}
