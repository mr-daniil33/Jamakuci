export interface Comic {
  title: string;
  cover: string;
  chapters: Array<Chapter>;
}

export interface Chapter {
  number: number;
  images: Array<ComicImage>;
}

interface ComicImage {
  src: string;
  width: number;
  height: number;
}

export const comics: Record<string, Comic> = {
  "iz-chashchi": {
    title: "Из чащи",
    cover: "/comics/iz-chashchi/iz-chashchi_cover.webp",
    chapters: [
      {
        number: 0,
        images: [
          {
            src: "/comics/iz-chashchi/chapter_0/chapter0.webp",
            width: 2480,
            height: 10282,
          },
        ],
      },
      {
        number: 1,
        images: [
          {
            src: "/comics/iz-chashchi/chapter_1/chapter1-1.webp",
            width: 2406,
            height: 16383,
          },
          {
            src: "/comics/iz-chashchi/chapter_1/chapter1-2.webp",
            width: 2480,
            height: 13517,
          },
        ],
      },
    ],
  },
};
