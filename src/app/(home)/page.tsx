import styles from "./page.module.css";
import Image from "next/image";
import Link from "next/link";

interface ComicCardProps {
  cover: string;
  href: string;
  title: string;
  width: number;
  height: number;
}

function Hero() {
  return (
    <section className={styles.hero}>
      <Image
        className={styles.hero__mascotGiant}
        src="/images/mascot-giant.webp"
        alt="Гигантский маскот"
        width={1969}
        height={3328}
        sizes="(min-width: 640px) clamp(180px, 13vw, 220px), 50vw"
        loading="eager"
      />
      <div>
        <h1>
          <Image
            className={styles.hero__title}
            src="/images/hello.webp"
            alt="Привет!"
            width={3508}
            height={2480}
            sizes="(min-width: 640px) clamp(200px, 15vw, 260px), 50vw"
            loading="eager"
          />
        </h1>

        <p className={styles.hero__description}>
          Здесь вы можете с комфортом прочитать мой комикс, а потом сделать
          что-то еще, но я пока ничего не придумала.
        </p>
      </div>
    </section>
  );
}

function SectionDivider() {
  return <div className={styles.divider} aria-hidden="true"></div>;
}

function ComicCard({ cover, href, title, width, height }: ComicCardProps) {
  const coverUrl = "/comics/" + cover;
  return (
    <section className={styles.comic}>
      <Link href={href} className={`${styles.comic__link} interactive-book`}>
        <Image
          className={`${styles.comic__book} ${styles.comic__bookClosed}`}
          src={coverUrl}
          alt="Книга комикса"
          width={width}
          height={height}
          sizes="(min-width: 640px) clamp(200px, 16vw, 260px), 70vw"
        />
        <Image
          className={`${styles.comic__book} ${styles.comic__bookOpened}`}
          src={coverUrl.replace("book", "book-opened")}
          alt=""
          width={width}
          height={height}
          sizes="(min-width: 640px) clamp(200px, 16vw, 260px), 70vw"
        />
      </Link>
      <Link
        href={href}
        className={`${styles.comic__button} interactive-button`}
      >
        {title}
      </Link>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <SectionDivider />
      <div className={styles.comic__showcase}>
        <ComicCard
          cover="iz-chashchi/iz-chashchi_book.webp"
          title='читать "Из чащи"'
          href="/iz-chashchi"
          width={1588}
          height={1900}
        />
        <SectionDivider />
        <ComicCard
          cover="in-progress_book.webp"
          title="скоро..."
          href="#"
          width={1363}
          height={1548}
        />
      </div>
      <SectionDivider />
    </>
  );
}
