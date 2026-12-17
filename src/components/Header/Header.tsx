"use client";

import styles from "./Header.module.css";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  return (
    <header className={styles.header}>
      <button aria-label="Открыть меню" className={styles.header__menu}>
        <Image src="/images/menu.svg" alt="" width={34} height={25} />
      </button>
      <Link href="/" className={styles.header__title}>
        jamakuci
      </Link>
      {!isHomePage && (
        <Link href="/" className={styles.header__logo}>
          <Image
            className={styles.header__mascot}
            src="/images/logo.webp"
            alt="Логотип Jamakuci"
            width={781}
            height={783}
            sizes="62px"
          />
        </Link>
      )}
    </header>
  );
}
