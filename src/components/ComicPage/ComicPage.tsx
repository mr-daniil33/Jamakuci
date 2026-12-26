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
    <div className={styles.comicPage__container}>
      <Image
        loading="eager"
        className={styles.comicPage__cover}
        src={cover}
        alt="Обложка комикса"
        width={2480}
        height={3508}
        sizes="(min-width: 768px) clamp(280px, 27vw, 390px), 55vw"
      />
      <section className={styles.comicPage__comic}>
        <h1 className={styles.comicPage__title}>{title}</h1>

        <ul className={styles.comicPage__contents}>
          {chapters.map((chapter) => {
            return (
              <li key={chapter.number}>
                <Link
                  href={"/" + slug + "/" + chapter.number}
                  className="interactive-link"
                >
                  Часть {chapter.number}
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
