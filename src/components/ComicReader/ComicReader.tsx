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
              sizes="70vw"
              key={image.src}
            />
          );
        })}
      </div>
      <div className={styles.comicReader__controllers}>
        {prevChapterHref && <Link href={prevChapterHref} aria-label="Предыдущая глава">⟵</Link>}
        {nextChapterHref && <Link href={nextChapterHref} aria-label="Следующая глава">⟶</Link>}
      </div>
      <Link href={contentsHref} className={styles.comicReader__contentsLink}>вернуться к оглавлению</Link>
    </section>
  );
}
