// Server-side data fetching. Pages that call these render real article
// content into the HTML, so crawlers (Google Search and the AdSense reviewer)
// see publisher content instead of a client-side "Loading..." screen.
import { NewsArticle } from "@/data/newsData";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  "https://ascensionnews-backend.onrender.com/api/v1";

// The backend runs on Render and can cold-start; don't let a slow backend
// hang the page render. Callers fall back to client-side fetching.
const TIMEOUT_MS = 8000;
export const REVALIDATE_SECONDS = 300;

async function getJson<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(`${API_URL}${path}`, {
      next: { revalidate: REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch (error) {
    console.error(`Server fetch failed for ${path}:`, error);
    return null;
  }
}

type ListResponse = { items?: NewsArticle[] };

export async function fetchHotNews(limit = 10): Promise<NewsArticle[]> {
  const data = await getJson<ListResponse>(`/news/hot?page=1&limit=${limit}`);
  return data?.items ?? [];
}

export async function fetchTrendingNews(limit = 10): Promise<NewsArticle[]> {
  const data = await getJson<ListResponse>(
    `/news/trending?page=1&limit=${limit}`
  );
  return data?.items ?? [];
}

export async function fetchNewsByTopic(
  topic: string,
  limit = 3
): Promise<NewsArticle[]> {
  const data = await getJson<ListResponse>(
    `/news/by-topics?topics=${encodeURIComponent(topic)}&page=1&limit=${limit}`
  );
  return data?.items ?? [];
}

export async function fetchNewsById(id: string): Promise<NewsArticle | null> {
  const data = await getJson<{ item?: NewsArticle } & Partial<NewsArticle>>(
    `/news/${encodeURIComponent(id)}`
  );
  if (!data) return null;
  if (data.item) return data.item;
  return data.id && data.title ? (data as NewsArticle) : null;
}
