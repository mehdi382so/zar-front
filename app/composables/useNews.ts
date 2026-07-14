import type { News } from "~/types/news";

import news0 from "~/assets/images/news/news-01.png";
import news1 from "~/assets/images/news/news-02.png";
import news2 from "~/assets/images/news/news-03.png";
import news3 from "~/assets/images/news/news-04.png";
import news4 from "~/assets/images/news/news-05.png";

export const useNews = (): News[] => [
  {
    id: 0,
    image: news0,
    date: "news.items.0.date",
    title: "news.items.0.title",
    description: "news.items.0.description"
  },
  {
    id: 1,
    image: news1,
    date: "news.items.1.date",
    title: "news.items.1.title",
    description: "news.items.1.description"
  },
  {
    id: 2,
    image: news2,
    date: "news.items.2.date",
    title: "news.items.2.title",
    description: "news.items.2.description"
  },
  {
    id: 3,
    image: news3,
    date: "news.items.3.date",
    title: "news.items.3.title",
    description: "news.items.3.description"
  },
  {
    id: 4,
    image: news4,
    date: "news.items.4.date",
    title: "news.items.4.title",
    description: "news.items.4.description"
  }
];
