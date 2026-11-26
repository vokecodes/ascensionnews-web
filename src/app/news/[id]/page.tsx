import type { Metadata } from "next";
import { cache } from "react";
import ArticleView from "./ArticleView";
import { fetchNewsById, fetchTrendingNews } from "@/api/server";
import { articleCanShowAds, getArticleBody } from "@/lib/articleText";

// A headline plus a short teaser that links out is thin content. Keep those
// pages (and ones the server can't resolve) out of the index so Google and
// the AdSense reviewer judge the site by its substantial pages.
const NOINDEX: Metadata["robots"] = { index: false, follow: true };

export const revalidate = 300;

type Params = Promise<{ id: string }>;

// Shared between generateMetadata and the page so the article is fetched once.
const getArticle = cache((id: string) => fetchNewsById(id));

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { id } = await params;
  const article = await getArticle(id);
  if (!article) return { robots: NOINDEX };

  const description = getArticleBody(article)?.slice(0, 160);
  const image = article.imageUrl || article.image;
  return {
    title: `${article.title} | Ascension News`,
    description,
    robots: articleCanShowAds(article) ? undefined : NOINDEX,
    openGraph: {
      title: article.title,
      description,
      type: "article",
      images: image ? [image] : undefined,
    },
  };
}

export default async function ArticlePage({ params }: { params: Params }) {
  const { id } = await params;
  const [article, trending] = await Promise.all([
    getArticle(id),
    fetchTrendingNews(6),
  ]);
  const related = trending
    .filter((item) => String(item.id) !== String(id))
    .slice(0, 4);

  return (
    <ArticleView id={id} initialArticle={article} initialRelated={related} />
  );
}
