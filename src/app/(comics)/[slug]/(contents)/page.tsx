import { notFound } from "next/navigation";
import { comics } from "@/data/comics";
import ComicPage from "@/components/ComicPage/ComicPage";

export function generateStaticParams() {
  const params = Object.keys(comics).map((slug) => {
    return {
      slug,
    };
  });
  return params;
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!Object.hasOwn(comics, slug) || !comics[slug]) {
    notFound();
  }
  return <ComicPage {...comics[slug]} slug={slug} />;
}
