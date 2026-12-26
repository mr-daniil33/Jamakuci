"use client";

import styles from "./Header.module.css";
import Image from "next/image";
import Link from "next/link";
import Sidebar from "../Sidebar/Sidebar";
import { useRef } from "react";

interface HeaderProps {
  showLogo: boolean;
}

export default function Header({ showLogo }: HeaderProps) {
  const sidebarRef = useRef<HTMLDialogElement>(null);
  return (
    <>
      <header className={styles.header}>
        <button
          aria-label="Открыть меню"
          className={`${styles.header__menu} interactive-icon`}
          onClick={() => sidebarRef.current?.showModal()}
        >
          <Image src="/images/menu.svg" alt="" width={34} height={25} />
        </button>
        <Link href="/" className={`${styles.header__title} interactive-icon`}>
          jamakuci
        </Link>
        {showLogo && (
          <Link href="/" className={`${styles.header__logo} interactive-icon`}>
            <Image
              className={styles.header__mascot}
              src="/images/logo.webp"
              alt="Логотип Jamakuci"
              width={781}
              height={783}
              sizes="clamp(62px, 5vw, 72px)"
            />
          </Link>
        )}
      </header>
      <Sidebar sidebarRef={sidebarRef} />
    </>
  );
}
