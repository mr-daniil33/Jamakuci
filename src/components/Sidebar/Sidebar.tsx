import styles from "./Sidebar.module.css";
import Image from "next/image";
import Link from "next/link";
import { RefObject } from "react";

interface SidebarProps {
  sidebarRef: RefObject<HTMLDialogElement | null>;
}

export default function Sidebar({ sidebarRef }: SidebarProps) {
  function closeSidebar() {
    sidebarRef.current?.close();
  }
  return (
    <dialog
      ref={sidebarRef}
      className={styles.sidebar}
      aria-label="Главное меню"
      closedby="any"
    >
      <div className={styles.sidebar__menu}>
        <button
          aria-label="Закрыть меню"
          className={styles.sidebar__button}
          onClick={closeSidebar}
        >
          <Image src="/images/menu.svg" alt="" width={34} height={25} />
        </button>
      </div>
      <nav>
        <ul className={styles.sidebar__list}>
          <li>
            <Link
              href="/iz-chashchi"
              onClick={closeSidebar}
              className="interactive-link"
            >
              комикс
            </Link>
          </li>
          <li>
            <Link
              href="/contacts"
              onClick={closeSidebar}
              className="interactive-link"
            >
              контакты
            </Link>
          </li>
        </ul>
      </nav>
    </dialog>
  );
}
