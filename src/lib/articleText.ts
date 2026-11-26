import { NewsArticle } from "@/data/newsData";

// The news feed provider returns this string instead of the article body on
// its free tier. Showing it as the article text made every story page look
// empty/broken, so treat it (and similar placeholders) as missing content.
const PLACEHOLDER_PATTERNS = [/only available in paid plans/i];

function isPlaceholder(text: string): boolean {
  return PLACEHOLDER_PATTERNS.some((re) => re.test(text));
}

/** The best real body text for an article, or null if there is none. */
export function getArticleBody(article: NewsArticle): string | null {
  const content = article.content?.trim();
  if (content && !isPlaceholder(content)) return content;
  const summary = article.summary?.trim();
  if (summary && !isPlaceholder(summary)) return summary;
  return null;
}

/**
 * Only show ads next to an article that has a substantial body on this page.
 * A headline plus a short teaser that links out is "low value content" under
 * AdSense policy, so those pages stay ad-free.
 */
export const MIN_BODY_CHARS_FOR_ADS = 1200;

export function articleCanShowAds(article: NewsArticle): boolean {
  const body = getArticleBody(article);
  return !!body && body.length >= MIN_BODY_CHARS_FOR_ADS;
}
