import styles from "./ComicReader.module.css";
import type { Chapter } from "@/data/comics.ts";
import Image from "next/image";
import Link from "next/link";

interface ComicReaderProps {
  chapter: Chapter;
  prevChapterHref: string | undefined;
  nextChapterHref: string | undefined;
  contentsHref: string;
}

export default function ComicReader({
  chapter,
  prevChapterHref,
  nextChapterHref,
  contentsHref,
}: ComicReaderProps) {
  return (
    <section className={styles.comicReader__comic}>
      <div className={styles.comicReader__images}>
        {chapter.images.map((image) => {
          return (
            <Image
              className={styles.comicReader__image}
              src={image.src}
              alt="Страница комикса"
              width={image.width}
              height={image.height}
              sizes="(min-width: 800px) 800px, 100vw"
              key={image.src}
            />
          );
        })}
      </div>
      <div className={styles.comicReader__controllers}>
        {prevChapterHref && (
          <Link
            href={prevChapterHref}
            aria-label="Предыдущая глава"
            className="interactive-button"
          >
            <Image
              src={"/images/arrow.svg"}
              alt="Стрелочка влево"
              width="48"
              height="24"
              sizes="48px"
            />
          </Link>
        )}
        {nextChapterHref && (
          <Link
            href={nextChapterHref}
            aria-label="Следующая глава"
            className="interactive-button"
          >
            <Image
              src={"/images/arrow.svg"}
              alt="Стрелочка вправо"
              width="48"
              height="24"
              sizes="48px"
              className={styles.comicReader__nextArrow}
            />
          </Link>
        )}
      </div>
      <Link
        href={contentsHref}
        className={`${styles.comicReader__contentsLink} interactive-button`}
      >
        вернуться к оглавлению
      </Link>
    </section>
  );
}
