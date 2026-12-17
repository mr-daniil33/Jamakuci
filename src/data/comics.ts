interface Comic {
  title: string;
  cover: string;
  chapters: Array<Chapter>;
}

interface Chapter {
  number: number;
  images: Array<string>;
}

export const comics: Record<string, Comic> = {
  "iz-chashchi": {
    title: "Из чащи",
    cover: "/comics/iz-chashchi/iz-chashchi_cover.webp",
    chapters: [
      {
        number: 0,
        images: ["/comics/iz-chashchi/chapter_0/chapter0.webp"],
      },
    ],
  },
};
