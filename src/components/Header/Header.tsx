import styles from "./Header.module.css";
import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <header className={styles.header}>
      <button aria-label="Открыть меню">
        <Image
          className={styles.header__menu}
          src="/images/menu.svg"
          alt=""
          width={34}
          height={25}
        />
      </button>
      <Link href="/" className={styles.header__title}>
        jamakuci
      </Link>
      <Link href="/">
        <Image
          className={styles.header__logo}
          src="/images/logo.webp"
          alt="Логотип Jamakuci"
          width={781}
          height={783}
          sizes="62px"
        />
      </Link>
    </header>
  );
}
