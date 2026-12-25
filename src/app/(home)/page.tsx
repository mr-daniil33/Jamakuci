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
        sizes="50vw"
        loading="eager"
      />
      <h1>
        <Image
          className={styles.hero__title}
          src="/images/hello.webp"
          alt="Привет!"
          width={3508}
          height={2480}
          sizes="50vw"
          loading="eager"
        />
      </h1>

      <p className={styles.hero__description}>
        Здесь вы можете с комфортом прочитать мой комикс, а потом сделать что-то
        еще, но я пока ничего не придумала.
      </p>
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
      <Link href={href} className={styles.comic__link}>
        <Image
          className={styles.comic__book}
          src={coverUrl}
          alt="Книга комикса"
          width={width}
          height={height}
          sizes="70vw"
        />
      </Link>
      <Link href={href} className={styles.comic__button}>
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
      <SectionDivider />
    </>
  );
}
