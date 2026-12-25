import styles from "./ComicPage.module.css";
import Image from "next/image";
import Link from "next/link";
import type { Comic } from "@/data/comics";

export default function ComicPage({
  title,
  cover,
  chapters,
  slug,
}: Comic & { slug: string }) {
  return (
    <>
      <section className={styles.comicPage__comic}>
        <Image
          loading="eager"
          className={styles.comicPage__cover}
          src={cover}
          alt="Обложка комикса"
          width={2480}
          height={3508}
          sizes="55vw"
        />
        <h1 className={styles.comicPage__title}>{title}</h1>
      </section>
      <ul className={styles.comicPage__contents}>
        {chapters.map((chapter) => {
          return (
            <li key={chapter.number}>
              <Link href={"/" + slug + "/" + chapter.number}>
                Часть {chapter.number}
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}
