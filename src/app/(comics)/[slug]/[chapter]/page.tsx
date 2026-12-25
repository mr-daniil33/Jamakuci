import ComicReader from "@/components/ComicReader/ComicReader";
import { comics } from "@/data/comics";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  const comicEntries = Object.entries(comics);
  const params = comicEntries.flatMap(([slug, comic]) => {
    return comic.chapters.map((chapter) => {
      return {
        slug,
        chapter: chapter.number.toString(),
      };
    });
  });

  return params;
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string; chapter: string }>;
}) {
  const { slug, chapter } = await params;
  if (!Object.hasOwn(comics, slug) || !comics[slug]) {
    notFound();
  }
  const currentChapterIndex = comics[slug].chapters.findIndex(
    (chapt) => chapt.number.toString() === chapter,
  );
  const currentChapter = comics[slug].chapters[currentChapterIndex];
  if (!currentChapter) notFound();
  const prevChapter = comics[slug].chapters[currentChapterIndex - 1];
  const prevChapterHref = prevChapter
    ? `/${slug}/${prevChapter.number}`
    : undefined;
  const nextChapter = comics[slug].chapters[currentChapterIndex + 1];
  const nextChapterHref = nextChapter
    ? `/${slug}/${nextChapter.number}`
    : undefined;
  const contentsHref = `/${slug}`;

  return (
    <ComicReader
      chapter={currentChapter}
      prevChapterHref={prevChapterHref}
      nextChapterHref={nextChapterHref}
      contentsHref={contentsHref}
    />
  );
}
