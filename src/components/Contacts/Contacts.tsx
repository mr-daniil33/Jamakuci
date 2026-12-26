import styles from "./Contacts.module.css";
import Image from "next/image";

export default function Contacts() {
  return (
    <section className={styles.contacts__container}>
      <h1 className={styles.contacts__title}>найдите меня здесь!</h1>
      <ul className={styles.contacts__links}>
        <li>
          <a href="mailto:jamakuci@fables.monster" className="interactive-link">
            <Image
              alt=""
              src="/images/mail-logo.webp"
              width={109}
              height={104}
            />
            jamakuci@fables.monster
          </a>
        </li>
        <li>
          <a href="https://t.me/jamakuci" className="interactive-link">
            <Image alt="" src="/images/tg-logo.webp" width={111} height={108} />
            t.me/jamakuci
          </a>
        </li>
        <li>
          <a
            href="https://www.deviantart.com/jamaiszu/gallery/85468009/featured"
            className="interactive-link"
          >
            <Image
              alt=""
              src="/images/deviant-logo.webp"
              width={119}
              height={119}
            />
            jamakuci
          </a>
        </li>
      </ul>
    </section>
  );
}
